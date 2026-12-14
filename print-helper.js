/* print-helper.js - ぱぱん式 プリント教材 PWA対応・A4 PDF/画像出力ヘルパー */
(function (global) {
    'use strict';

    // A4 200 DPI 相当のピクセルサイズ
    const A4_PORTRAIT_PX = { width: 1654, height: 2339 };
    const A4_LANDSCAPE_PX = { width: 2339, height: 1654 };
    // A4 PDF ポイントサイズ (1pt = 1/72 inch)
    const A4_PORTRAIT_PT = { width: 595.28, height: 841.89 };
    const A4_LANDSCAPE_PT = { width: 841.89, height: 595.28 };

    const FONT_MAIN = '"UD Digital Kyokasho-tai-R", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif';
    const FONT_MARU = '"Zen Maru Gothic", "UD Digital Kyokasho-tai-R", "Hiragino Maru Gothic ProN", "Meiryo", sans-serif';
    const FONT_SANS = '"Noto Sans JP", "UD Digital Kyokasho-tai-R", "Hiragino Kaku Gothic ProN", "Meiryo", sans-serif';

    let styleInjected = false;
    let modalElements = null;
    let activeBlobUrls = [];
    let currentModalState = null;

    // =========================================================================
    // 環境判定
    // =========================================================================

    function isStandalonePwa() {
        try {
            if (global.navigator && global.navigator.standalone === true) return true;
            if (typeof global.matchMedia === 'function') {
                return (
                    global.matchMedia('(display-mode: standalone)').matches ||
                    global.matchMedia('(display-mode: fullscreen)').matches ||
                    global.matchMedia('(display-mode: minimal-ui)').matches
                );
            }
        } catch (err) {
            // 環境判定エラー時は通常ブラウザ扱い
        }
        return false;
    }

    function isIOS() {
        try {
            const ua = (global.navigator && global.navigator.userAgent) || '';
            const platform = (global.navigator && global.navigator.platform) || '';
            const maxTouch = (global.navigator && global.navigator.maxTouchPoints) || 0;
            return /iPad|iPhone|iPod/.test(ua) || (platform === 'MacIntel' && maxTouch > 1);
        } catch (err) {
            return false;
        }
    }

    function isAndroid() {
        try {
            const ua = (global.navigator && global.navigator.userAgent) || '';
            return /Android/i.test(ua);
        } catch (err) {
            return false;
        }
    }

    function isMobilePwa() {
        return isStandalonePwa() && (isIOS() || isAndroid());
    }

    // =========================================================================
    // バイナリ・PDF 生成ユーティリティ（完全同期・外部依存なし）
    // =========================================================================

    function encodeAscii(str) {
        const bytes = new Uint8Array(str.length);
        for (let i = 0; i < str.length; i++) {
            bytes[i] = str.charCodeAt(i) & 0xff;
        }
        return bytes;
    }

    function dataUrlToUint8Array(dataUrl) {
        const commaIndex = dataUrl.indexOf(',');
        const base64 = commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
        const binary = global.atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes;
    }

    function pad10(num) {
        return String(num).padStart(10, '0');
    }

    /**
     * JPEG バイト列を1ページの A4 PDF (PDF 1.4) に格納して Blob を返す
     */
    function buildPdfFromJpegBytes(jpegBytes, pxWidth, pxHeight, orientation) {
        const pt = orientation === 'landscape' ? A4_LANDSCAPE_PT : A4_PORTRAIT_PT;
        const pageW = pt.width.toFixed(2);
        const pageH = pt.height.toFixed(2);

        const chunks = [];
        let offset = 0;

        function pushBytes(arr) {
            chunks.push(arr);
            offset += arr.length;
        }

        function pushText(text) {
            pushBytes(encodeAscii(text));
        }

        // PDF ヘッダ（バイナリコメント行は 0xE2 0xE3 0xCF 0xD3 で4バイト固定）
        pushText('%PDF-1.4\n');
        pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

        const offsets = [0]; // index 0 は未使用、1〜5が各オブジェクトの開始バイト位置

        // 1: Catalog
        offsets[1] = offset;
        pushText('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

        // 2: Pages
        offsets[2] = offset;
        pushText('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

        // 3: Page
        offsets[3] = offset;
        pushText(
            '3 0 obj\n' +
            '<< /Type /Page /Parent 2 0 R ' +
            '/MediaBox [0 0 ' + pageW + ' ' + pageH + '] ' +
            '/Resources << /XObject << /Im0 4 0 R >> >> ' +
            '/Contents 5 0 R >>\n' +
            'endobj\n'
        );

        // 4: Image XObject (/DCTDecode)
        offsets[4] = offset;
        pushText(
            '4 0 obj\n' +
            '<< /Type /XObject /Subtype /Image ' +
            '/Width ' + pxWidth + ' /Height ' + pxHeight + ' ' +
            '/ColorSpace /DeviceRGB /BitsPerComponent 8 ' +
            '/Filter /DCTDecode /Length ' + jpegBytes.length + ' >>\n' +
            'stream\n'
        );
        pushBytes(jpegBytes);
        pushText('\nendstream\nendobj\n');

        // 5: Page Content Stream
        const contentStream = 'q\n' + pageW + ' 0 0 ' + pageH + ' 0 0 cm\n/Im0 Do\nQ\n';
        offsets[5] = offset;
        pushText(
            '5 0 obj\n' +
            '<< /Length ' + contentStream.length + ' >>\n' +
            'stream\n' +
            contentStream +
            'endstream\nendobj\n'
        );

        // xref テーブル（各エントリは厳密に20バイト: 10桁 + ' 00000 n \n'）
        const xrefOffset = offset;
        pushText('xref\n0 6\n');
        pushText('0000000000 65535 f \n');
        for (let i = 1; i <= 5; i++) {
            pushText(pad10(offsets[i]) + ' 00000 n \n');
        }

        // trailer
        pushText(
            'trailer\n' +
            '<< /Size 6 /Root 1 0 R >>\n' +
            'startxref\n' +
            xrefOffset + '\n' +
            '%%EOF\n'
        );

        return new Blob(chunks, { type: 'application/pdf' });
    }

    // =========================================================================
    // Canvas 描画・出力生成
    // =========================================================================

    function createA4Canvas(orientation) {
        const size = orientation === 'landscape' ? A4_LANDSCAPE_PX : A4_PORTRAIT_PX;
        const canvas = document.createElement('canvas');
        canvas.width = size.width;
        canvas.height = size.height;
        const ctx = canvas.getContext('2d');
        // JPEG 出力時に透過が黒くならないよう白背景で塗りつぶす
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size.width, size.height);
        return canvas;
    }

    function safeDrawImage(ctx, imgEl, x, y, w, h, alpha, skipImages) {
        if (skipImages || !imgEl) return;
        try {
            if (!imgEl.complete || !imgEl.naturalWidth) return;
            ctx.save();
            if (typeof alpha === 'number') {
                ctx.globalAlpha = alpha;
            }
            ctx.drawImage(imgEl, x, y, w, h);
            ctx.restore();
        } catch (err) {
            // 画像描画失敗時は文字・枠の生成を止めない
        }
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
        const radius = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + w - radius, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        ctx.lineTo(x + w, y + h - radius);
        ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        ctx.lineTo(x + radius, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }

    function getOrientation(options) {
        if (options && (options.orientation === 'landscape' || options.orientation === 'portrait')) {
            return options.orientation;
        }
        const type = options && options.type;
        return (type === 'romaji' || type === 'kanji') ? 'landscape' : 'portrait';
    }

    function renderToCanvas(type, orientation, skipImages) {
        const canvas = createA4Canvas(orientation);
        const ctx = canvas.getContext('2d');
        const W = canvas.width;
        const H = canvas.height;
        const opt = { skipImages: !!skipImages };

        switch (type) {
            case 'math100':
                renderMath100(ctx, W, H);
                break;
            case 'hissan':
                renderHissan(ctx, W, H);
                break;
            case 'alphabet':
                renderAlphabet(ctx, W, H, opt);
                break;
            case 'kana':
                renderKana(ctx, W, H, opt);
                break;
            case 'romaji':
                renderRomaji(ctx, W, H, opt);
                break;
            case 'kanji':
                renderKanji(ctx, W, H, opt);
                break;
            default:
                throw new Error('未対応のプリント種別です: ' + type);
        }

        return canvas;
    }

    /**
     * Canvas を同期的に描画し、PDF と PNG の Blob を生成する
     * file:// 等で画像汚染エラー (SecurityError) が出た場合は画像なしで再試行する
     */
    function generatePrintOutputs(options) {
        const type = options.type;
        const orientation = getOrientation(options);
        let canvas = renderToCanvas(type, orientation, false);
        let jpegDataUrl;
        let pngDataUrl;

        try {
            jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
            pngDataUrl = canvas.toDataURL('image/png');
        } catch (err) {
            // 汚染 Canvas 対策：画像要素をスキップして再描画する
            canvas = renderToCanvas(type, orientation, true);
            jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
            pngDataUrl = canvas.toDataURL('image/png');
        }

        const jpegBytes = dataUrlToUint8Array(jpegDataUrl);
        const pdfBlob = buildPdfFromJpegBytes(jpegBytes, canvas.width, canvas.height, orientation);
        const pngBytes = dataUrlToUint8Array(pngDataUrl);
        const pngBlob = new Blob([pngBytes], { type: 'image/png' });

        return {
            pdfBlob: pdfBlob,
            pngBlob: pngBlob,
            orientation: orientation
        };
    }

    // =========================================================================
    // 1. ひゃくますけいさん表 (math100.html)
    // =========================================================================

    function renderMath100(ctx, W, H) {
        const marginX = 110;
        const marginTop = 95;
        const blockWidth = W - marginX * 2;
        const titleHeight = 52;
        const tableHeight = 940;
        const blockGap = 115;

        const blocks = [
            { titleId: 'title1', tableId: 'table1', topY: marginTop },
            { titleId: 'title2', tableId: 'table2', topY: marginTop + titleHeight + tableHeight + blockGap }
        ];

        blocks.forEach(function (block) {
            const titleEl = document.getElementById(block.titleId);
            const tableEl = document.getElementById(block.tableId);
            const titleText = titleEl ? titleEl.textContent.trim() : '';

            // 見出し
            ctx.fillStyle = '#333333';
            ctx.font = 'bold 34px ' + FONT_MAIN;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(titleText, W / 2, block.topY + titleHeight / 2);

            if (!tableEl) return;
            const rows = Array.from(tableEl.querySelectorAll('tr'));
            const rowCount = rows.length || 11;
            const colCount = rows[0] ? rows[0].children.length : 11;
            const cellW = blockWidth / colCount;
            const cellH = tableHeight / rowCount;
            const tableTop = block.topY + titleHeight + 12;

            rows.forEach(function (tr, rIdx) {
                const cells = Array.from(tr.children);
                cells.forEach(function (cell, cIdx) {
                    const x = marginX + cIdx * cellW;
                    const y = tableTop + rIdx * cellH;
                    const isHeader = cell.tagName === 'TH';

                    if (isHeader) {
                        ctx.fillStyle = '#f2f2f2';
                        ctx.fillRect(x, y, cellW, cellH);
                    }

                    ctx.strokeStyle = '#000000';
                    ctx.lineWidth = 3;
                    ctx.strokeRect(x, y, cellW, cellH);

                    const text = cell.textContent.trim();
                    if (text) {
                        ctx.fillStyle = '#111111';
                        ctx.font = (isHeader ? 'bold ' : '') + '36px ' + FONT_SANS;
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillText(text, x + cellW / 2, y + cellH / 2 + 2);
                    }
                });
            });
        });
    }

    // =========================================================================
    // 2. ２けたのひっさん (hissan.html)
    // =========================================================================

    function renderHissan(ctx, W, H) {
        const items = Array.from(document.querySelectorAll('#sheet .problem-outer'));
        const padX = 115;
        const padY = 125;
        const cols = 3;
        const rows = 4;
        const colGap = 45;
        const rowGap = 45;
        const cellW = (W - padX * 2 - colGap * (cols - 1)) / cols;
        const cellH = (H - padY * 2 - rowGap * (rows - 1)) / rows;

        items.forEach(function (item, idx) {
            if (idx >= cols * rows) return;
            const r = Math.floor(idx / cols);
            const c = idx % cols;
            const boxX = padX + c * (cellW + colGap);
            const boxY = padY + r * (cellH + rowGap);

            const numEl = item.querySelector('.problem-number');
            const numLabel = numEl ? numEl.textContent.trim() : '(' + (idx + 1) + ')';

            // 問題番号
            ctx.fillStyle = '#888888';
            ctx.font = 'bold 28px ' + FONT_MARU;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(numLabel, boxX + 12, boxY + 12);

            // 被減数/被加数・演算子・減数/加数を DOM から取得
            const hissanBox = item.querySelector('.hissan-box');
            if (!hissanBox) return;
            const children = Array.from(hissanBox.children);
            const topNum = children[0] ? children[0].textContent.trim() : '';
            const opEl = hissanBox.querySelector('.operator');
            const opText = opEl ? opEl.textContent.trim() : '';
            let bottomNum = '';
            if (children[1]) {
                // .operator のテキストを除いた数字部分を抽出
                bottomNum = children[1].textContent.replace(opText, '').trim();
            }

            const numRightX = boxX + cellW * 0.72;
            const numFontSize = 94;
            const topNumY = boxY + 125;
            const bottomNumY = topNumY + 115;

            ctx.fillStyle = '#222222';
            ctx.font = 'bold ' + numFontSize + 'px ' + FONT_MARU;
            ctx.textAlign = 'right';
            ctx.textBaseline = 'alphabetic';

            // 右揃え＋1文字ずつ描画して字間を広く確保
            drawSpacedRightText(ctx, topNum, numRightX, topNumY, 12);
            drawSpacedRightText(ctx, bottomNum, numRightX, bottomNumY, 12);

            // 演算子
            ctx.font = 'bold 74px ' + FONT_MARU;
            ctx.textAlign = 'right';
            ctx.fillText(opText, numRightX - 165, bottomNumY - 6);

            // 横線（下に十分な書き込み余白を残す）
            const lineY = bottomNumY + 26;
            ctx.strokeStyle = '#333333';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(numRightX - 245, lineY);
            ctx.lineTo(numRightX + 28, lineY);
            ctx.stroke();
        });
    }

    function drawSpacedRightText(ctx, text, rightX, y, extraGap) {
        const chars = Array.from(text);
        let cursorX = rightX;
        ctx.textAlign = 'right';
        for (let i = chars.length - 1; i >= 0; i--) {
            const ch = chars[i];
            const w = ctx.measureText(ch).width;
            ctx.fillText(ch, cursorX, y);
            cursorX -= (w + extraGap);
        }
    }

    // =========================================================================
    // 3. アルファベット表 (print_alphabet.html)
    // =========================================================================

    function renderAlphabet(ctx, W, H, opt) {
        const cards = Array.from(document.querySelectorAll('#grid-container .char-card'));
        const mascotImg = document.querySelector('#grid-container .mascot-img');
        const footerEl = document.querySelector('.sheet-footer');
        const footerText = footerEl ? footerEl.textContent.trim() : 'ぱぱん式 アルファベット表';

        const marginX = 55;
        const marginTop = 55;
        const footerAreaH = 65;
        const cols = 4;
        const rows = 7;
        const gap = 16;
        const gridW = W - marginX * 2;
        const gridH = H - marginTop - footerAreaH - 30;
        const cellW = (gridW - gap * (cols - 1)) / cols;
        const cellH = (gridH - gap * (rows - 1)) / rows;

        cards.forEach(function (card, idx) {
            const r = Math.floor(idx / cols);
            const c = idx % cols;
            const x = marginX + c * (cellW + gap);
            const y = marginTop + r * (cellH + gap);

            // カード背景・枠線
            ctx.fillStyle = '#ffffff';
            drawRoundedRect(ctx, x, y, cellW, cellH, 20);
            ctx.fill();
            ctx.strokeStyle = '#d5d5d5';
            ctx.lineWidth = 3;
            ctx.stroke();

            const upper = (card.querySelector('.upper') || {}).textContent || '';
            const lower = (card.querySelector('.lower') || {}).textContent || '';
            const hiraYomi = (card.querySelector('.hiragana-yomi') || {}).textContent || '';
            const icon = (card.querySelector('.icon') || {}).textContent || '';
            const word = (card.querySelector('.word') || {}).textContent || '';
            const yomi = (card.querySelector('.yomi') || {}).textContent || '';

            // 大文字・小文字
            ctx.textBaseline = 'alphabetic';
            ctx.font = 'bold 84px ' + FONT_MAIN;
            const uW = ctx.measureText(upper).width;
            const lW = ctx.measureText(lower).width;
            const letterGap = 18;
            const totalW = uW + letterGap + lW;
            const startX = x + (cellW - totalW) / 2;
            const lettersY = y + 92;

            ctx.textAlign = 'left';
            ctx.fillStyle = '#e91e63';
            ctx.fillText(upper, startX, lettersY);
            ctx.fillStyle = '#3f51b5';
            ctx.fillText(lower, startX + uW + letterGap, lettersY);

            // ひらがな読み
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#555555';
            ctx.font = 'bold 28px ' + FONT_MAIN;
            ctx.fillText(hiraYomi, x + cellW / 2, y + 124);

            // 点線区切り
            ctx.save();
            ctx.strokeStyle = '#e5e5e5';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.moveTo(x + 16, y + 148);
            ctx.lineTo(x + cellW - 16, y + 148);
            ctx.stroke();
            ctx.restore();

            // 絵文字
            ctx.fillStyle = '#222222';
            ctx.font = '62px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
            ctx.fillText(icon, x + cellW / 2, y + 196);

            // 英単語
            ctx.fillStyle = '#555555';
            ctx.font = 'bold 24px ' + FONT_MAIN;
            ctx.fillText(word, x + cellW / 2, y + 244);

            // カタカナ読み
            ctx.fillStyle = '#888888';
            ctx.font = '20px ' + FONT_MAIN;
            ctx.fillText(yomi, x + cellW / 2, y + 272);
        });

        // 末尾2マス結合スペースにマスコット画像
        if (mascotImg && mascotImg.complete && mascotImg.naturalWidth > 0) {
            const mascotX = marginX + 2 * (cellW + gap);
            const mascotY = marginTop + 6 * (cellH + gap);
            const mascotBoxW = cellW * 2 + gap;
            const mascotBoxH = cellH;
            const aspect = mascotImg.naturalWidth / mascotImg.naturalHeight;
            let drawH = mascotBoxH * 0.86;
            let drawW = drawH * aspect;
            if (drawW > mascotBoxW * 0.86) {
                drawW = mascotBoxW * 0.86;
                drawH = drawW / aspect;
            }
            safeDrawImage(
                ctx,
                mascotImg,
                mascotX + (mascotBoxW - drawW) / 2,
                mascotY + (mascotBoxH - drawH) / 2,
                drawW,
                drawH,
                1,
                opt.skipImages
            );
        }

        // フッター
        ctx.strokeStyle = '#eeeeee';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(marginX, H - footerAreaH - 12);
        ctx.lineTo(W - marginX, H - footerAreaH - 12);
        ctx.stroke();

        ctx.fillStyle = '#ff9800';
        ctx.font = 'bold 26px ' + FONT_MAIN;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(footerText, W / 2, H - footerAreaH / 2 - 4);
    }

    // =========================================================================
    // 4. あいうえお・カタカナ表 (print_kana.html)
    // =========================================================================

    function renderKana(ctx, W, H, opt) {
        const container = document.getElementById('grid-container');
        const cells = container ? Array.from(container.children) : [];
        const footerEl = document.querySelector('.sheet-footer');
        const footerText = footerEl ? footerEl.textContent.trim() : 'ぱぱん式 ひらがな・カタカナ表';

        const marginX = 52;
        const marginTop = 52;
        const footerAreaH = 60;
        const cols = 5;
        const rows = 10;
        const gap = 12;
        const gridW = W - marginX * 2;
        const gridH = H - marginTop - footerAreaH - 25;
        const cellW = (gridW - gap * (cols - 1)) / cols;
        const cellH = (gridH - gap * (rows - 1)) / rows;

        cells.forEach(function (cell, idx) {
            if (idx >= cols * rows) return;
            const r = Math.floor(idx / cols);
            const c = idx % cols;
            const x = marginX + c * (cellW + gap);
            const y = marginTop + r * (cellH + gap);

            if (cell.classList.contains('char-card')) {
                ctx.fillStyle = '#ffffff';
                drawRoundedRect(ctx, x, y, cellW, cellH, 16);
                ctx.fill();
                ctx.strokeStyle = '#888888';
                ctx.lineWidth = 2.5;
                ctx.stroke();

                const hira = (cell.querySelector('.hira') || {}).textContent || '';
                const kata = (cell.querySelector('.kata') || {}).textContent || '';
                const icon = (cell.querySelector('.icon') || {}).textContent || '';
                const word = (cell.querySelector('.word') || {}).textContent || '';

                // ひらがな・カタカナ横並び
                ctx.textBaseline = 'alphabetic';
                ctx.font = 'bold 68px ' + FONT_MAIN;
                const hW = ctx.measureText(hira).width;
                ctx.font = 'bold 54px ' + FONT_MAIN;
                const kW = ctx.measureText(kata).width;
                const pairGap = 14;
                const startX = x + (cellW - (hW + pairGap + kW)) / 2;
                const charY = y + 96;

                ctx.textAlign = 'left';
                ctx.fillStyle = '#333333';
                ctx.font = 'bold 68px ' + FONT_MAIN;
                ctx.fillText(hira, startX, charY);

                ctx.fillStyle = '#1976d2';
                ctx.font = 'bold 54px ' + FONT_MAIN;
                ctx.fillText(kata, startX + hW + pairGap, charY);

                // 点線
                ctx.save();
                ctx.strokeStyle = '#eeeeee';
                ctx.lineWidth = 2;
                ctx.setLineDash([6, 6]);
                ctx.beginPath();
                ctx.moveTo(x + 14, y + 118);
                ctx.lineTo(x + cellW - 14, y + 118);
                ctx.stroke();
                ctx.restore();

                // 絵文字＋単語
                ctx.textBaseline = 'middle';
                ctx.font = '40px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
                const iconW = ctx.measureText(icon).width;
                ctx.font = 'bold 23px ' + FONT_MAIN;
                const wordW = ctx.measureText(word).width;
                const wordGap = 10;
                const bottomTotalW = iconW + wordGap + wordW;
                const bottomStartX = x + (cellW - bottomTotalW) / 2;
                const bottomY = y + 162;

                ctx.textAlign = 'left';
                ctx.fillStyle = '#222222';
                ctx.font = '40px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
                ctx.fillText(icon, bottomStartX, bottomY);

                ctx.fillStyle = '#555555';
                ctx.font = 'bold 23px ' + FONT_MAIN;
                ctx.fillText(word, bottomStartX + iconW + wordGap, bottomY);
            } else if (cell.classList.contains('mascot-cell')) {
                const img = cell.querySelector('img');
                if (img && img.complete && img.naturalWidth > 0) {
                    const aspect = img.naturalWidth / img.naturalHeight;
                    let drawW = cellW * 0.72;
                    let drawH = drawW / aspect;
                    if (drawH > cellH * 0.85) {
                        drawH = cellH * 0.85;
                        drawW = drawH * aspect;
                    }
                    safeDrawImage(
                        ctx,
                        img,
                        x + (cellW - drawW) / 2,
                        y + (cellH - drawH) / 2,
                        drawW,
                        drawH,
                        0.8,
                        opt.skipImages
                    );
                }
            }
        });

        // フッター
        ctx.strokeStyle = '#eeeeee';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(marginX, H - footerAreaH - 10);
        ctx.lineTo(W - marginX, H - footerAreaH - 10);
        ctx.stroke();

        ctx.fillStyle = '#ff9800';
        ctx.font = 'bold 24px ' + FONT_MAIN;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(footerText, W / 2, H - footerAreaH / 2 - 4);
    }

    // =========================================================================
    // 5. ローマ字表 (print_romaji.html) - A4横
    // =========================================================================

    function renderRomaji(ctx, W, H, opt) {
        const padX = 80;
        const padY = 70;
        const areaGap = 40;
        const totalW = W - padX * 2;
        const totalH = H - padY * 2;
        // 元の CSS flex: 1.4 と flex: 1 の比率
        const leftW = (totalW - areaGap) * (1.4 / 2.4);
        const rightW = (totalW - areaGap) * (1.0 / 2.4);
        const leftX = padX;
        const rightX = padX + leftW + areaGap;

        // --- 左エリア：清音 5列×11行 ---
        const seionEl = document.querySelector('.seion-area');
        const seionCells = seionEl ? Array.from(seionEl.children) : [];
        const sCols = 5;
        const sRows = 11;
        const sGap = 10;
        const sCellW = (leftW - sGap * (sCols - 1)) / sCols;
        const sCellH = (totalH - sGap * (sRows - 1)) / sRows;

        let gridIdx = 0; // 55マスの現在位置
        seionCells.forEach(function (cell, domIdx) {
            if (cell.classList.contains('icon-cell')) {
                // わ行の 2〜4 列目を結合 (col 1..3)
                const r = Math.floor(gridIdx / sCols);
                const c = gridIdx % sCols;
                const spanW = sCellW * 3 + sGap * 2;
                const x = leftX + c * (sCellW + sGap);
                const y = padY + r * (sCellH + sGap);
                const iconImg = cell.querySelector('img');
                if (iconImg && iconImg.complete && iconImg.naturalWidth > 0) {
                    const aspect = iconImg.naturalWidth / iconImg.naturalHeight;
                    let drawH = sCellH * 0.85;
                    let drawW = drawH * aspect;
                    if (drawW > spanW * 0.85) {
                        drawW = spanW * 0.85;
                        drawH = drawW / aspect;
                    }
                    safeDrawImage(
                        ctx,
                        iconImg,
                        x + (spanW - drawW) / 2,
                        y + (sCellH - drawH) / 2,
                        drawW,
                        drawH,
                        0.9,
                        opt.skipImages
                    );
                }
                gridIdx += 3;
                return;
            }

            if (cell.classList.contains('special-n')) {
                // 最終行 5列結合
                const r = Math.floor(gridIdx / sCols);
                const x = leftX;
                const y = padY + r * (sCellH + sGap);
                ctx.fillStyle = '#fff9c4';
                drawRoundedRect(ctx, x, y, leftW, sCellH, 10);
                ctx.fill();
                ctx.strokeStyle = '#ffeb3b';
                ctx.lineWidth = 4;
                ctx.stroke();

                const kana = (cell.querySelector('.kana') || {}).textContent || 'ん';
                const romaji = (cell.querySelector('.romaji') || {}).textContent || 'nn';

                ctx.textBaseline = 'middle';
                ctx.textAlign = 'right';
                ctx.fillStyle = '#444444';
                ctx.font = 'bold 50px ' + FONT_MAIN;
                ctx.fillText(kana, x + leftW / 2 - 22, y + sCellH / 2);

                ctx.textAlign = 'left';
                ctx.fillStyle = '#006064';
                ctx.font = 'bold 58px Arial, sans-serif';
                ctx.fillText(romaji, x + leftW / 2 + 22, y + sCellH / 2);

                gridIdx += 5;
                return;
            }

            const r = Math.floor(gridIdx / sCols);
            const c = gridIdx % sCols;
            const x = leftX + c * (sCellW + sGap);
            const y = padY + r * (sCellH + sGap);

            if (cell.classList.contains('header-cell')) {
                ctx.fillStyle = '#00acc1';
                drawRoundedRect(ctx, x, y, sCellW, sCellH, 10);
                ctx.fill();
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 34px ' + FONT_MAIN;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(cell.textContent.trim(), x + sCellW / 2, y + sCellH / 2);
            } else {
                const kanaEl = cell.querySelector('.kana');
                const romajiEl = cell.querySelector('.romaji');
                if (!kanaEl && !romajiEl) {
                    // 空セル
                    ctx.fillStyle = '#f9f9f9';
                    drawRoundedRect(ctx, x, y, sCellW, sCellH, 10);
                    ctx.fill();
                } else {
                    const isOdd = (domIdx + 1) % 2 === 1;
                    ctx.fillStyle = isOdd ? '#f0fdff' : '#ffffff';
                    drawRoundedRect(ctx, x, y, sCellW, sCellH, 10);
                    ctx.fill();
                    ctx.strokeStyle = '#b2ebf2';
                    ctx.lineWidth = 2.5;
                    ctx.stroke();

                    drawRomajiCellText(ctx, x, y, sCellW, sCellH, kanaEl.textContent, romajiEl.textContent);
                }
            }

            gridIdx += 1;
        });

        // --- 右エリア：濁音・半濁音・小さい文字 ---
        const rightEl = document.querySelector('.right-area');
        if (!rightEl) return;

        const labels = Array.from(rightEl.querySelectorAll('.section-label'));
        const dakuonGrids = Array.from(rightEl.querySelectorAll('.dakuon-grid'));
        const smallBox = rightEl.querySelector('.small-char-box');

        let curY = padY;
        const labelH = 54;
        const dGap = 10;
        const dCellW = (rightW - dGap * 4) / 5;
        const dCellH = 114;

        // 1. 濁音（4行×5列）
        const label0 = labels[0] ? labels[0].textContent.trim() : '濁音（だくおん）';
        drawSectionLabel(ctx, rightX, curY, rightW, labelH, '#00838f', label0);
        curY += labelH + 10;

        if (dakuonGrids[0]) {
            const cells = Array.from(dakuonGrids[0].querySelectorAll('.cell'));
            cells.forEach(function (cell, idx) {
                const r = Math.floor(idx / 5);
                const c = idx % 5;
                const x = rightX + c * (dCellW + dGap);
                const y = curY + r * (dCellH + dGap);
                const isOdd = (idx + 1) % 2 === 1;
                ctx.fillStyle = isOdd ? '#f0fdff' : '#ffffff';
                drawRoundedRect(ctx, x, y, dCellW, dCellH, 10);
                ctx.fill();
                ctx.strokeStyle = '#b2ebf2';
                ctx.lineWidth = 2.5;
                ctx.stroke();

                const kana = (cell.querySelector('.kana') || {}).textContent || '';
                const romaji = (cell.querySelector('.romaji') || {}).textContent || '';
                drawRomajiCellText(ctx, x, y, dCellW, dCellH, kana, romaji);
            });
            curY += 4 * dCellH + 3 * dGap + 24;
        }

        // 2. 半濁音（1行×5列）
        const label1 = labels[1] ? labels[1].textContent.trim() : '半濁音（はんだくおん）';
        drawSectionLabel(ctx, rightX, curY, rightW, labelH, '#e91e63', label1);
        curY += labelH + 10;

        if (dakuonGrids[1]) {
            const cells = Array.from(dakuonGrids[1].querySelectorAll('.cell'));
            cells.forEach(function (cell, idx) {
                const x = rightX + idx * (dCellW + dGap);
                const y = curY;
                ctx.fillStyle = '#fce4ec';
                drawRoundedRect(ctx, x, y, dCellW, dCellH, 10);
                ctx.fill();
                ctx.strokeStyle = '#f8bbd0';
                ctx.lineWidth = 2.5;
                ctx.stroke();

                const kana = (cell.querySelector('.kana') || {}).textContent || '';
                const romaji = (cell.querySelector('.romaji') || {}).textContent || '';
                drawRomajiCellText(ctx, x, y, dCellW, dCellH, kana, romaji);
            });
            curY += dCellH + 24;
        }

        // 3. 小さい文字の入力
        const label2 = labels[2] ? labels[2].textContent.trim() : '小さい文字の入力';
        drawSectionLabel(ctx, rightX, curY, rightW, labelH, '#4caf50', label2);
        curY += labelH + 10;

        const boxH = padY + totalH - curY;
        ctx.fillStyle = '#f1f8e9';
        drawRoundedRect(ctx, rightX, curY, rightW, boxH, 18);
        ctx.fill();
        ctx.strokeStyle = '#81c784';
        ctx.lineWidth = 4;
        ctx.stroke();

        if (smallBox) {
            const items = Array.from(smallBox.children);
            const innerPadX = 24;
            const innerPadY = 18;
            const stepH = (boxH - innerPadY * 2) / Math.max(items.length, 1);

            items.forEach(function (el, idx) {
                const centerY = curY + innerPadY + stepH * (idx + 0.5);
                if (el.classList.contains('small-title')) {
                    ctx.fillStyle = '#2e7d32';
                    ctx.font = 'bold 28px ' + FONT_MAIN;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(el.textContent.trim(), rightX + rightW / 2, centerY - 4);

                    ctx.save();
                    ctx.strokeStyle = '#a5d6a7';
                    ctx.lineWidth = 2;
                    ctx.setLineDash([6, 6]);
                    ctx.beginPath();
                    ctx.moveTo(rightX + innerPadX, centerY + stepH * 0.36);
                    ctx.lineTo(rightX + rightW - innerPadX, centerY + stepH * 0.36);
                    ctx.stroke();
                    ctx.restore();
                } else if (el.classList.contains('rule-row')) {
                    const rowW = rightW - innerPadX * 2;
                    const rowH = Math.min(stepH * 0.82, 48);
                    ctx.fillStyle = '#ffffff';
                    drawRoundedRect(ctx, rightX + innerPadX, centerY - rowH / 2, rowW, rowH, 10);
                    ctx.fill();

                    // ペア（rule-ex + rule-romaji）を均等配置
                    const spans = Array.from(el.children);
                    const pairs = [];
                    for (let i = 0; i < spans.length; i += 2) {
                        pairs.push({
                            ex: spans[i] ? spans[i].textContent.trim() : '',
                            rm: spans[i + 1] ? spans[i + 1].textContent.trim() : ''
                        });
                    }
                    const slotW = rowW / Math.max(pairs.length, 1);
                    pairs.forEach(function (pair, pIdx) {
                        const slotCenterX = rightX + innerPadX + slotW * (pIdx + 0.5);
                        ctx.textBaseline = 'middle';
                        ctx.font = 'bold 30px ' + FONT_MAIN;
                        const exW = ctx.measureText(pair.ex).width;
                        ctx.font = 'bold 34px Arial, sans-serif';
                        const rmW = ctx.measureText(pair.rm).width;
                        const g = 14;
                        const startX = slotCenterX - (exW + g + rmW) / 2;

                        ctx.textAlign = 'left';
                        ctx.fillStyle = '#333333';
                        ctx.font = 'bold 30px ' + FONT_MAIN;
                        ctx.fillText(pair.ex, startX, centerY);

                        ctx.fillStyle = '#d84315';
                        ctx.font = 'bold 34px Arial, sans-serif';
                        ctx.fillText(pair.rm, startX + exW + g, centerY);
                    });
                } else if (el.classList.contains('tips')) {
                    ctx.fillStyle = '#555555';
                    ctx.font = 'bold 23px ' + FONT_MAIN;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(el.textContent.trim(), rightX + rightW / 2, centerY);
                }
            });
        }
    }

    function drawSectionLabel(ctx, x, y, w, h, bgColor, text) {
        ctx.fillStyle = bgColor;
        drawRoundedRect(ctx, x, y, w, h, 10);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px ' + FONT_MAIN;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, x + w / 2, y + h / 2);
    }

    function drawRomajiCellText(ctx, x, y, w, h, kana, romaji) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#444444';
        ctx.font = 'bold 36px ' + FONT_MAIN;
        ctx.fillText(kana, x + w / 2, y + h * 0.34);

        ctx.fillStyle = '#006064';
        ctx.font = 'bold 36px Arial, sans-serif';
        ctx.fillText(romaji, x + w / 2, y + h * 0.72);
    }

    // =========================================================================
    // 6. かんじ かきとりプリント (print_kanji.html) - A4横・縦書き
    // =========================================================================

    const ROTATED_VERTICAL_CHARS = new Set(['ー', '〜', '～', '－', '-', '（', '）', '(', ')', '「', '」', '『', '』']);
    const SMALL_OFFSET_VERTICAL_CHARS = new Set([
        '、', '。', 'っ', 'ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ',
        'ッ', 'ャ', 'ュ', 'ョ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ'
    ]);

    function drawVerticalChar(ctx, ch, centerX, centerY, fontSize, color, fontFamily) {
        ctx.save();
        ctx.fillStyle = color;
        ctx.font = fontSize + 'px ' + fontFamily;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (ROTATED_VERTICAL_CHARS.has(ch)) {
            ctx.translate(centerX, centerY);
            ctx.rotate(Math.PI / 2);
            ctx.fillText(ch, 0, 0);
        } else if (SMALL_OFFSET_VERTICAL_CHARS.has(ch)) {
            const isPunct = ch === '、' || ch === '。';
            const dx = isPunct ? fontSize * 0.28 : fontSize * 0.08;
            const dy = isPunct ? -fontSize * 0.24 : -fontSize * 0.06;
            ctx.fillText(ch, centerX + dx, centerY + dy);
        } else {
            ctx.fillText(ch, centerX, centerY);
        }
        ctx.restore();
    }

    function extractKanjiProblemData(problemEl) {
        const textWrap = problemEl.querySelector('.problem-text');
        if (!textWrap) return { before: '', reading: '', after: '' };

        let before = '';
        let reading = '';
        let after = '';
        let seenBox = false;

        Array.from(textWrap.children).forEach(function (child) {
            if (child.classList.contains('kanji-box-wrapper')) {
                seenBox = true;
                const hintEl = child.querySelector('.reading-hint');
                reading = hintEl ? hintEl.textContent.trim() : '';
            } else if (!seenBox) {
                before += child.textContent;
            } else {
                after += child.textContent;
            }
        });

        return {
            before: before.replace(/\s+/g, ''),
            reading: reading.replace(/\s+/g, ''),
            after: after.replace(/\s+/g, '')
        };
    }

    function renderKanji(ctx, W, H, opt) {
        const padX = 95;
        const padY = 82;
        const headerH = 84;
        const titleEl = document.getElementById('display-title');
        const titleText = titleEl ? titleEl.textContent.trim() : 'かんじ かきとり';

        // ヘッダー
        ctx.fillStyle = '#333333';
        ctx.font = 'bold 46px ' + FONT_MAIN;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(titleText, padX, padY + headerH * 0.45);

        // 名前欄
        const nameLineW = 460;
        const nameX = W - padX - nameLineW;
        ctx.font = '34px ' + FONT_MAIN;
        ctx.fillText('なまえ：', nameX, padY + headerH * 0.48);

        ctx.strokeStyle = '#333333';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(padX, padY + headerH);
        ctx.lineTo(W - padX, padY + headerH);
        ctx.stroke();

        // 上段・下段エリア
        const tierTop = padY + headerH + 22;
        const totalTierH = H - padY - tierTop;
        const tierH = totalTierH / 2;

        // 上段と下段の区切り点線
        ctx.save();
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([10, 10]);
        ctx.beginPath();
        ctx.moveTo(padX, tierTop + tierH);
        ctx.lineTo(W - padX, tierTop + tierH);
        ctx.stroke();
        ctx.restore();

        const topProblems = Array.from(document.querySelectorAll('#top-tier .problem')).map(extractKanjiProblemData);
        const bottomProblems = Array.from(document.querySelectorAll('#bottom-tier .problem')).map(extractKanjiProblemData);

        renderKanjiTier(ctx, padX, tierTop + 14, W - padX * 2, tierH - 28, topProblems);
        renderKanjiTier(ctx, padX, tierTop + tierH + 14, W - padX * 2, tierH - 28, bottomProblems);

        // 左下のキャラクター画像
        const charImgs = Array.from(document.querySelectorAll('.char-images img'));
        let imgX = padX;
        const imgBottomY = H - padY - 12;
        charImgs.forEach(function (img) {
            if (!img.complete || !img.naturalWidth) return;
            const drawW = 148;
            const drawH = drawW * (img.naturalHeight / img.naturalWidth);
            safeDrawImage(ctx, img, imgX, imgBottomY - drawH, drawW, drawH, 0.9, opt.skipImages);
            imgX += drawW + 24;
        });
    }

    function renderKanjiTier(ctx, areaX, areaY, areaW, areaH, problems) {
        const colCount = 12;
        const rightMargin = 35;
        const usableW = areaW - rightMargin;
        const colW = usableW / colCount;

        problems.forEach(function (prob, idx) {
            if (idx >= colCount) return;
            // 縦書きのため右から左へ並べる
            const colCenterX = areaX + usableW - (idx + 0.5) * colW;

            const baseTextFont = 42;
            const baseStep = 48;
            const baseBoxSize = 90;
            const baseBoxGap = 16;
            const baseHintFont = 24;
            const baseHintStep = 26;

            const beforeChars = Array.from(prob.before);
            const afterChars = Array.from(prob.after);
            const hintChars = Array.from(prob.reading);

            const readingH = hintChars.length * baseHintStep;
            const boxTotalH = Math.max(baseBoxSize, readingH) + baseBoxGap * 2;
            const rawTotalH = beforeChars.length * baseStep + boxTotalH + afterChars.length * baseStep;

            // 段の高さを超える場合はその列のみ縮小して見切れを防ぐ
            const scale = rawTotalH > areaH ? (areaH / rawTotalH) : 1;

            const textFont = baseTextFont * scale;
            const step = baseStep * scale;
            const boxSize = baseBoxSize * scale;
            const boxGap = baseBoxGap * scale;
            const hintFont = baseHintFont * scale;
            const hintStep = baseHintStep * scale;

            let curY = areaY + 8;

            // 前の文
            beforeChars.forEach(function (ch) {
                drawVerticalChar(ctx, ch, colCenterX, curY + step / 2, textFont, '#222222', FONT_MAIN);
                curY += step;
            });

            // 漢字の書き取りマス
            curY += boxGap;
            const boxCenterY = curY + Math.max(boxSize, hintChars.length * hintStep) / 2;
            const boxX = colCenterX - boxSize / 2;
            const boxY = boxCenterY - boxSize / 2;

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(boxX, boxY, boxSize, boxSize);
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(boxX, boxY, boxSize, boxSize);

            // 十字の点線
            ctx.save();
            ctx.strokeStyle = '#aaaaaa';
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(boxX, boxY + boxSize / 2);
            ctx.lineTo(boxX + boxSize, boxY + boxSize / 2);
            ctx.moveTo(boxX + boxSize / 2, boxY);
            ctx.lineTo(boxX + boxSize / 2, boxY + boxSize);
            ctx.stroke();
            ctx.restore();

            // 右側の読みヒント（縦書き）
            if (hintChars.length > 0) {
                const hintX = boxX + boxSize + 18 * scale;
                const hintStartY = boxCenterY - (hintChars.length * hintStep) / 2;
                hintChars.forEach(function (ch, hIdx) {
                    drawVerticalChar(
                        ctx,
                        ch,
                        hintX,
                        hintStartY + (hIdx + 0.5) * hintStep,
                        hintFont,
                        '#444444',
                        FONT_MAIN
                    );
                });
            }

            curY += Math.max(boxSize, hintChars.length * hintStep) + boxGap;

            // 後の文
            afterChars.forEach(function (ch) {
                drawVerticalChar(ctx, ch, colCenterX, curY + step / 2, textFont, '#222222', FONT_MAIN);
                curY += step;
            });
        });
    }

    // =========================================================================
    // モーダル・案内 UI・印刷フロー制御
    // =========================================================================

    function injectStyles() {
        if (styleInjected || !document.head) return;
        styleInjected = true;

        const style = document.createElement('style');
        style.id = 'papan-print-helper-style';
        style.textContent = [
            '.papan-print-pwa-note {',
            '  margin: 10px auto 0;',
            '  padding: 8px 14px;',
            '  max-width: 680px;',
            '  background: #fff8e1;',
            '  border: 2px solid #ffb74d;',
            '  border-radius: 14px;',
            '  color: #6b4e3d;',
            '  font-size: 13px;',
            '  font-weight: bold;',
            '  line-height: 1.5;',
            '  text-align: center;',
            '  font-family: "UD Digital Kyokasho-tai-R", "Helvetica Neue", Arial, Meiryo, sans-serif;',
            '}',
            '.papan-print-pdf-btn {',
            '  background: linear-gradient(135deg, #ff9800, #f57c00) !important;',
            '  color: #ffffff !important;',
            '  border: none !important;',
            '  border-radius: 30px !important;',
            '  padding: 10px 18px !important;',
            '  font-size: 15px !important;',
            '  font-weight: bold !important;',
            '  cursor: pointer !important;',
            '  box-shadow: 0 3px 0 #e65100 !important;',
            '  margin: 4px 6px !important;',
            '  display: inline-flex !important;',
            '  align-items: center;',
            '  justify-content: center;',
            '  gap: 5px;',
            '  touch-action: manipulation;',
            '  -webkit-tap-highlight-color: transparent;',
            '  font-family: inherit;',
            '  text-decoration: none;',
            '}',
            '.papan-print-pdf-btn:active {',
            '  transform: translateY(2px);',
            '  box-shadow: 0 1px 0 #e65100 !important;',
            '}',
            '#papan-print-modal {',
            '  position: fixed;',
            '  inset: 0;',
            '  background: rgba(0, 0, 0, 0.58);',
            '  display: none;',
            '  align-items: center;',
            '  justify-content: center;',
            '  padding: 18px;',
            '  z-index: 99999;',
            '  box-sizing: border-box;',
            '  font-family: "UD Digital Kyokasho-tai-R", "Helvetica Neue", Arial, Meiryo, sans-serif;',
            '}',
            '#papan-print-modal.is-open {',
            '  display: flex;',
            '}',
            '.papan-print-dialog {',
            '  background: #ffffff;',
            '  border: 4px solid #ffad60;',
            '  border-radius: 24px;',
            '  max-width: 440px;',
            '  width: 100%;',
            '  padding: 22px 20px 20px;',
            '  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.24);',
            '  position: relative;',
            '  text-align: center;',
            '  color: #554c46;',
            '  box-sizing: border-box;',
            '  max-height: 90vh;',
            '  overflow-y: auto;',
            '}',
            '.papan-print-close {',
            '  position: absolute;',
            '  top: 12px;',
            '  right: 12px;',
            '  background: #f5f5f5 !important;',
            '  color: #777777 !important;',
            '  border: none !important;',
            '  border-radius: 50% !important;',
            '  width: 34px;',
            '  height: 34px;',
            '  font-size: 16px !important;',
            '  font-weight: bold;',
            '  cursor: pointer;',
            '  padding: 0 !important;',
            '  margin: 0 !important;',
            '  box-shadow: none !important;',
            '  touch-action: manipulation;',
            '}',
            '.papan-print-title {',
            '  margin: 4px 28px 10px;',
            '  font-size: 20px;',
            '  font-weight: bold;',
            '  color: #5b4538;',
            '}',
            '.papan-print-desc {',
            '  margin: 0 0 14px;',
            '  font-size: 13.5px;',
            '  line-height: 1.6;',
            '  color: #6b4e3d;',
            '  background: #f0f9ff;',
            '  border-radius: 14px;',
            '  padding: 10px 12px;',
            '  text-align: left;',
            '}',
            '.papan-print-actions {',
            '  display: flex;',
            '  flex-direction: column;',
            '  gap: 10px;',
            '}',
            '.papan-print-action-btn {',
            '  display: flex !important;',
            '  align-items: center;',
            '  justify-content: center;',
            '  gap: 8px;',
            '  width: 100%;',
            '  padding: 13px 16px !important;',
            '  margin: 0 !important;',
            '  border: none !important;',
            '  border-radius: 18px !important;',
            '  font-size: 16px !important;',
            '  font-weight: bold !important;',
            '  color: #ffffff !important;',
            '  cursor: pointer;',
            '  text-decoration: none;',
            '  box-sizing: border-box;',
            '  touch-action: manipulation;',
            '  -webkit-tap-highlight-color: transparent;',
            '  font-family: inherit;',
            '}',
            '.papan-print-action-btn:active {',
            '  transform: translateY(2px);',
            '  box-shadow: none !important;',
            '}',
            '.papan-print-btn-share { background: #ff9800 !important; box-shadow: 0 4px 0 #e65100 !important; }',
            '.papan-print-btn-pdf { background: #2196f3 !important; box-shadow: 0 4px 0 #1565c0 !important; }',
            '.papan-print-btn-open { background: #26a69a !important; box-shadow: 0 4px 0 #00796b !important; }',
            '.papan-print-btn-png { background: #66bb6a !important; box-shadow: 0 4px 0 #2e7d32 !important; }',
            '.papan-print-btn-native { background: #90a4ae !important; box-shadow: 0 4px 0 #607d8b !important; font-size: 14px !important; }',
            '.papan-print-guide {',
            '  margin-top: 14px;',
            '  padding: 10px 12px;',
            '  background: #fff8e1;',
            '  border-radius: 12px;',
            '  font-size: 12px;',
            '  line-height: 1.55;',
            '  color: #795548;',
            '  text-align: left;',
            '}',
            '@media print {',
            '  .papan-print-pwa-note, .papan-print-pdf-btn, #papan-print-modal {',
            '    display: none !important;',
            '  }',
            '}'
        ].join('\n');
        document.head.appendChild(style);
    }

    function revokeBlobUrls() {
        activeBlobUrls.forEach(function (url) {
            try {
                URL.revokeObjectURL(url);
            } catch (err) {
                // ignore
            }
        });
        activeBlobUrls = [];
    }

    function canShareFile(file) {
        try {
            if (!global.navigator || typeof global.navigator.share !== 'function') return false;
            if (typeof global.navigator.canShare === 'function') {
                return global.navigator.canShare({ files: [file] });
            }
            return true;
        } catch (err) {
            return false;
        }
    }

    function ensureModal() {
        injectStyles();
        if (modalElements) return modalElements;

        const overlay = document.createElement('div');
        overlay.id = 'papan-print-modal';
        overlay.setAttribute('aria-hidden', 'true');

        overlay.innerHTML = [
            '<div class="papan-print-dialog" role="dialog" aria-modal="true" aria-labelledby="papan-print-modal-title">',
            '  <button type="button" class="papan-print-close" aria-label="とじる">✖</button>',
            '  <div id="papan-print-modal-title" class="papan-print-title">🖨️ PDF・がぞうで プリント</div>',
            '  <div class="papan-print-desc"></div>',
            '  <div class="papan-print-actions">',
            '    <button type="button" class="papan-print-action-btn papan-print-btn-share">📤 きょうゆう（プリント / ファイル保存）</button>',
            '    <a class="papan-print-action-btn papan-print-btn-pdf" download>📄 PDFを ほぞんする</a>',
            '    <a class="papan-print-action-btn papan-print-btn-open" target="_blank" rel="noopener">👁️ PDFを ひらく</a>',
            '    <a class="papan-print-action-btn papan-print-btn-png" download>🖼️ がぞう（PNG）で ほぞん</a>',
            '    <button type="button" class="papan-print-action-btn papan-print-btn-native">🖨️ ブラウザの いんさつを ためす</button>',
            '  </div>',
            '  <div class="papan-print-guide"></div>',
            '</div>'
        ].join('');

        document.body.appendChild(overlay);

        const els = {
            overlay: overlay,
            closeBtn: overlay.querySelector('.papan-print-close'),
            desc: overlay.querySelector('.papan-print-desc'),
            shareBtn: overlay.querySelector('.papan-print-btn-share'),
            pdfLink: overlay.querySelector('.papan-print-btn-pdf'),
            openLink: overlay.querySelector('.papan-print-btn-open'),
            pngLink: overlay.querySelector('.papan-print-btn-png'),
            nativeBtn: overlay.querySelector('.papan-print-btn-native'),
            guide: overlay.querySelector('.papan-print-guide')
        };

        els.closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeModal();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
                closeModal();
            }
        });

        els.shareBtn.addEventListener('click', function () {
            if (!currentModalState || !currentModalState.pdfFile) return;
            try {
                const promise = global.navigator.share({
                    files: [currentModalState.pdfFile],
                    title: currentModalState.title
                });
                if (promise && typeof promise.catch === 'function') {
                    promise.catch(function (err) {
                        if (err && err.name === 'AbortError') return;
                        // 共有失敗時はそのままモーダル内で PDF 保存/表示を選べる
                    });
                }
            } catch (err) {
                // モーダル内の別ボタンで代替可能
            }
        });

        els.nativeBtn.addEventListener('click', function () {
            closeModal();
            setTimeout(function () {
                global.print();
            }, 60);
        });

        modalElements = els;
        return els;
    }

    function closeModal() {
        if (!modalElements) return;
        modalElements.overlay.classList.remove('is-open');
        modalElements.overlay.setAttribute('aria-hidden', 'true');
    }

    function showPrintModal(options, outputs, fromFallback) {
        const els = ensureModal();
        revokeBlobUrls();

        const filename = (options && options.filename) || 'papanshiki_print.pdf';
        const pngFilename = filename.replace(/\.pdf$/i, '') + '.png';
        const title = (options && options.title) || 'ぱぱん式 プリント';

        const pdfUrl = URL.createObjectURL(outputs.pdfBlob);
        const pngUrl = URL.createObjectURL(outputs.pngBlob);
        activeBlobUrls.push(pdfUrl, pngUrl);

        let pdfFile = null;
        try {
            pdfFile = new File([outputs.pdfBlob], filename, { type: 'application/pdf' });
        } catch (err) {
            pdfFile = null;
        }

        currentModalState = {
            pdfFile: pdfFile,
            title: title
        };

        const shareSupported = !!(pdfFile && canShareFile(pdfFile));
        els.shareBtn.style.display = shareSupported ? 'flex' : 'none';

        els.pdfLink.href = pdfUrl;
        els.pdfLink.setAttribute('download', filename);

        els.openLink.href = pdfUrl;

        els.pngLink.href = pngUrl;
        els.pngLink.setAttribute('download', pngFilename);

        if (isStandalonePwa()) {
            els.desc.textContent = fromFallback
                ? 'アプリ版では そのまま いんさつできないため、A4のPDFをつくりました。したのボタンから プリントや ほぞんができます。'
                : 'A4サイズのPDFと がぞうをつくりました。プリントや ほぞんに つかってね。';
        } else {
            els.desc.textContent = 'いまの もんだい・ひょうを A4サイズのPDFと がぞうにしました。ほぞんや きょうゆうができます。';
        }

        if (isIOS()) {
            els.guide.innerHTML = '💡 <strong>iPhone / iPad のおうちのかたへ：</strong><br>「きょうゆう」または「PDFをひらく」の共有メニュー（□に↑）から<strong>「プリント」</strong>や<strong>「"ファイル"に保存」</strong>を選べます。';
        } else if (isAndroid()) {
            els.guide.innerHTML = '💡 <strong>Android のおうちのかたへ：</strong><br>「きょうゆう」または「PDFをほぞんする」から、おうちのプリンタアプリやドライブに送って印刷できます。';
        } else {
            els.guide.innerHTML = '💡 ダウンロードしたPDFを開くと、そのまま印刷や保存ができます。';
        }

        els.overlay.classList.add('is-open');
        els.overlay.setAttribute('aria-hidden', 'false');
    }

    /**
     * プリントボタン押下時のメイン処理
     * - モバイルPWA: 同期で A4 PDF を生成し、OSの共有シート（プリント含む）を開く
     * - 通常ブラウザ / PC: 従来どおり window.print() を実行
     */
    function print(options) {
        injectStyles();
        if (!isMobilePwa()) {
            global.print();
            return;
        }

        let outputs;
        try {
            outputs = generatePrintOutputs(options);
        } catch (err) {
            global.print();
            return;
        }

        const filename = (options && options.filename) || 'papanshiki_print.pdf';
        const title = (options && options.title) || 'ぱぱん式 プリント';
        let pdfFile = null;
        try {
            pdfFile = new File([outputs.pdfBlob], filename, { type: 'application/pdf' });
        } catch (err) {
            pdfFile = null;
        }

        if (pdfFile && canShareFile(pdfFile)) {
            try {
                const promise = global.navigator.share({
                    files: [pdfFile],
                    title: title
                });
                if (promise && typeof promise.catch === 'function') {
                    promise.catch(function (err) {
                        if (err && err.name === 'AbortError') return;
                        showPrintModal(options, outputs, true);
                    });
                }
                return;
            } catch (err) {
                showPrintModal(options, outputs, true);
                return;
            }
        }

        showPrintModal(options, outputs, true);
    }

    /**
     * 「PDF・画像で保存」ボタン押下時：環境を問わず保存・共有モーダルを開く
     */
    function openPdfMenu(options) {
        injectStyles();
        try {
            const outputs = generatePrintOutputs(options);
            showPrintModal(options, outputs, false);
        } catch (err) {
            alert('PDFの作成に失敗しました。ブラウザの印刷機能をお試しください。');
        }
    }

    /**
     * ページ初期化：共通CSS注入と、PWA起動時のみの案内表示
     */
    function initPage(options) {
        injectStyles();
        if (!isStandalonePwa() || !options || !options.controlsSelector) return;

        const controls = document.querySelector(options.controlsSelector);
        if (!controls || controls.querySelector('.papan-print-pwa-note')) return;

        const note = document.createElement('div');
        note.className = 'papan-print-pwa-note';
        note.textContent = '📱 アプリ版では「プリント・印刷」を押すと、A4のPDFからプリントやほぞんができます。';
        controls.appendChild(note);
    }

    global.PapanPrint = {
        isStandalonePwa: isStandalonePwa,
        isMobilePwa: isMobilePwa,
        buildPdfFromJpegBytes: buildPdfFromJpegBytes,
        generatePrintOutputs: generatePrintOutputs,
        print: print,
        openPdfMenu: openPdfMenu,
        initPage: initPage
    };
})(window);
