/* ranking.js - 記録・目標・ポイント・スタンプ・どんぐり・株 管理 (全国ランキングUI改善版) */

const GAME_LIST = {
    'make10': { name: 'あわせて10', type: 'time', unit: '秒', url: 'make10.html' },
    'math_add_easy': { name: 'たしざん(くりあがりなし)', type: 'time', unit: '秒', url: 'sansuu.html' },
    'math_add_hard': { name: 'たしざん(くりあがりあり)', type: 'time', unit: '秒', url: 'sansuu.html' },
    'math_sub_easy': { name: 'ひきざん(くりさがりなし)', type: 'time', unit: '秒', url: 'sansuu.html' },
    'math_sub_hard': { name: 'ひきざん(くりさがりあり)', type: 'time', unit: '秒', url: 'sansuu.html' },
    'math_multi': { name: 'かけざん九九', type: 'time', unit: '秒', url: 'sansuu.html' },
    'math_div': { name: 'わりざん(わりきれる)', type: 'time', unit: '秒', url: 'sansuu.html' },
    'rain_math': { name: 'あめふり算数', type: 'score', unit: '点', url: 'rain.html' },
    'clock_read': { name: 'とけいの読み方', type: 'time', unit: '秒', url: 'whattime.html' },
    'triangle_angle': { name: '三角形の内角', type: 'time', unit: '秒', url: 'triangle.html' },
    'katakana': { name: 'カタカナ変換', type: 'time', unit: '秒', url: 'katakana.html' },
    'alphabet': { name: 'a-zアルファベット', type: 'time', unit: '秒', url: 'alphabet.html' },
    'romaji_hole': { name: 'ローマ字虫くい', type: 'time', unit: '秒', url: 'romaji_quiz.html' },
    'rain_vowel': { name: 'あめふりローマ字(母)', type: 'score', unit: '点', url: 'rain_vowel.html' },
    'rain_consonant': { name: 'あめふりローマ字(子)', type: 'score', unit: '点', url: 'rain_romaji.html' },
    'touch25': { name: '1から25までタッチ', type: 'time', unit: '秒', url: 'numbers.html' },
    'tsumitsumi': { name: '漢字つみつみ', type: 'score', unit: 'こ', url: 'tsumitsumi.html' },
    'memory': { name: 'どうぶつあわせ', type: 'time', unit: '秒', url: 'memory.html' },
    'youji': { name: 'えあわせパズル', type: 'time', unit: '秒', url: 'youji.html' },
    'shopping': { name: 'ぴったりしはらい', type: 'time', unit: '秒', url: 'shopping.html' },
    'memory_route': { name: 'きおくルートたんけん', type: 'score', unit: '点', url: 'memory_route.html' },
    'shopping_mission_brain': { name: 'かいものミッション', type: 'time', unit: '秒', url: 'shopping_mission_brain.html' },
    'attention_dual_task': { name: 'デュアルタスク', type: 'score', unit: '点', url: 'attention_dual_task.html' },
    'water': { name: '水槽パズル', type: 'time', unit: '秒', url: 'water.html' },
    'rail': { name: 'つなげて！トロッコ', type: 'time', unit: '秒', url: 'rail.html' },
    'daily_english': { name: 'まいにちエイゴ', type: 'time', unit: '秒', url: 'daily_english.html' },
    'frac_add_easy': { name: '分数たしざん(やさしい)', type: 'time', unit: '秒', url: 'sansuu_bunsu.html' },
    'frac_add_hard': { name: '分数たしざん(むずかしい)', type: 'time', unit: '秒', url: 'sansuu_bunsu.html' },
    'frac_sub_easy': { name: '分数ひきざん(やさしい)', type: 'time', unit: '秒', url: 'sansuu_bunsu.html' },
    'frac_sub_hard': { name: '分数ひきざん(むずかしい)', type: 'time', unit: '秒', url: 'sansuu_bunsu.html' },
    'frac_multi': { name: '分数かけ算', type: 'time', unit: '秒', url: 'sansuu_bunsu.html' },
    'math_strike': { name: '計算ビリヤード', type: 'score', unit: '点', url: 'math_strike.html' },
    'enogu_creator': { name: 'えのぐクリエーター', type: 'score', unit: '点', url: 'enogu_creator.html' },
    'eigo_nakama': { name: 'えいごDEなかまさがし', type: 'score', unit: '点', url: 'eigo_nakama.html' },
    'eiyou_balance': { name: '栄養バランスゲーム', type: 'score', unit: '点', url: 'eiyou_balance.html' },
    'job_quiz': { name: 'おしごとクイズ', type: 'score', unit: '点', url: 'jobs/job_quiz.html' },
    'science_lab': { name: 'ヒー先生のふしぎ研究所', type: 'score', unit: '点', url: 'science_lab.html' },
    'programming_labo': { name: 'プログラミングラボ', type: 'score', unit: '回', url: 'programming_labo/index.html' },
    'crane_bar_threading': { name: 'クレーンゲーム棒とおし', type: 'score', unit: '回', url: 'crane_bar_threading.html' },
    'molkky': { name: '森のモルック', type: 'score', unit: '点', url: 'molkky.html' },
    'math_molkky': { name: 'ひきざんモルック', type: 'score', unit: '点', url: 'math_molkky.html' },
    'word_crossword': { name: 'もりのクロスワード', type: 'score', unit: 'pt', url: 'crossword/index.html' },
    'slide_puzzle': { name: 'スライドパズル', type: 'time', unit: '秒', url: 'slide_puzzle.html' },
    'kakezan_maze': { name: 'かけざんめいろ(ミックス)', type: 'time', unit: '秒', url: 'kakezan_maze.html' },
    'bunpo_learn': { name: '文法マスター', type: 'score', unit: 'pt', url: 'bunpo_learn.html' },
    'dungeon': { name: '計算ダンジョン', type: 'score', unit: 'pt', url: 'dungeon.html' },
    'flash_anzan': { name: 'フラッシュあんざん', type: 'score', unit: 'pt', url: 'flash_anzan.html' },
    'kuku_99': { name: 'かけざん九九チャレンジ', type: 'score', unit: 'pt', url: '99.html' },
    'bunsho': { name: 'バラバラぶんしょう', type: 'score', unit: 'pt', url: 'bunsho.html' },
    'kanji_1grade': { name: '1年生のかんじクイズ', type: 'score', unit: 'pt', url: '1gradekanji.html' },
    'kanji_dungeon_2grade': { name: '漢字ダンジョン（2年生）', type: 'score', unit: 'pt', url: 'kanji_dungeon_2grade.html' },
    'alphabet_read': { name: 'ABCよみかたクイズ', type: 'score', unit: 'pt', url: 'alphabet_read.html' },
    'hyakunin_isshu': { name: '五色百人一首クイズ', type: 'score', unit: 'pt', url: '100home.html' },
    'english_talk': { name: 'アンと英語でおしゃべり', type: 'score', unit: 'pt', url: 'english_talk.html' },
    'flash_emoji': { name: 'フラッシュえもじ', type: 'score', unit: 'pt', url: 'flash.html' },
    'kyorokyoro': { name: 'どこにきえた？動体視力', type: 'score', unit: 'pt', url: 'kyorokyoro.html' },
    'search_count': { name: 'かぞえてさがして', type: 'score', unit: 'pt', url: 'search_count.html' },
    'count30': { name: '30をいわせろ！', type: 'score', unit: 'pt', url: 'count30.html' },
    'detective': { name: '名探偵ぱぱん', type: 'score', unit: 'pt', url: 'detective.html' },
    'calc_puzzle': { name: 'けいさんパズル', type: 'score', unit: 'pt', url: 'calc_puzzle.html' }
};

// --- リアル株価連動設定 ---
// ユーザーが作成したGoogleスプレッドシートの「Webに公開(CSV)」URLをここに入れます
const REAL_MARKET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT11R_97G1YmVITxEtQ7zspehsp2SsjKbflETP1_0VDkLzJQAYLnVjXJXOIE32WJDTUTcZ8PnlxTJa6/pub?output=csv';

// 新しい銘柄を追加
const STOCK_MASTER = {
    'motor': { name: 'ぱぱん自動車', currency: 'point', initPrice: 500, volatility: 0.02, dividendRate: 0.01, bias: 0.002, desc: 'あんぜん運転で 人気の会社' },
    'food': { name: 'どんぐり食品', currency: 'point', initPrice: 500, volatility: 0.05, dividendRate: 0.03, bias: 0.001, desc: '配当(はいとう)が 多いよ' },
    'tech': { name: 'ギャラクシーIT', currency: 'donguri', initPrice: 10, volatility: 0.20, dividendRate: 0.0, bias: 0.0, desc: 'あがったり さがったり' },
    // ▼ 追加分 ▼
    'nikkei': { name: 'ぱぱんの森平均株価', type: 'linked', linkage: 'NI225', currency: 'point', initPrice: 1000, volatility: 0.0, dividendRate: 0.005, divisor: 100, desc: 'ぱぱんの森の平均株価と連動するよ' },
    'sp500': { name: 'とおくの山SP500', type: 'linked', linkage: 'SP500', currency: 'point', initPrice: 100, volatility: 0.0, dividendRate: 0.005, divisor: 10, desc: 'とおくの山を代表する500社の株価と連動するよ' },
    'wheat': { name: '小麦 (1kg)', type: 'linked', linkage: 'WHEAT', currency: 'point', initPrice: 200, volatility: 0.0, dividendRate: 0.005, divisor: 0.1, desc: 'パンや麺(めん)の材料になるよ' },
    'gold': { name: '金（ゴールド）', type: 'linked', linkage: 'GOLD', currency: 'point', initPrice: 10000, volatility: 0.0, dividendRate: 0.0, divisor: 1, desc: 'きらきら 金色にかがやく かたい石' },
    'oil': { name: 'オイル', type: 'linked', linkage: 'WTI', currency: 'point', initPrice: 100, volatility: 0.0, dividendRate: 0.0, divisor: 1, desc: 'のりものや ストーブを うごかすよ' },
    'nasdaq': { name: 'とおくの山NSD100', type: 'linked', linkage: 'NASDAQ100', currency: 'point', initPrice: 300, volatility: 0.0, dividendRate: 0.0, divisor: 50, desc: 'とおくの山の ハイテクな 会社たち' }
};

// --- 定数定義 ---
const STORAGE_KEY = 'papan_records_v1';
const GOAL_KEY = 'papan_goals_v1';
const AUTO_GOAL_KEY = 'papan_auto_goals_v1';
const POINT_KEY = 'papan_points_v1';
const REWARDED_KEY = 'papan_rewarded_goals_v1';
const STAMP_KEY = 'papan_stamps_v3';
const MARKET_KEY = 'papan_market_v1';
const STOCK_KEY = 'papan_stocks_v1';
const COLLECTION_KEY = 'papan_collection_v1';
const PLAY_LOG_KEY = 'papan_play_log_v1';       // 直近30日のプレイ履歴
const PARENT_PICKS_KEY = 'papan_parent_picks_v1'; // 保護者が選択したコンテンツ（全員共通）
const PARENT_BONUS_KEY = 'papan_parent_bonus_v1'; // 保護者ボーナス受取済みフラグ
const ACTIVE_USER_KEY = 'papan_active_user_v1';   // 全ページ共通のアクティブユーザー記憶
const DAILY_POINT_DIVIDEND_CAP = 1000;
const POINT_DIVIDEND_RECEIVE_CAP = 3000;

// localStorage の安全な読み書き（JSON破損・容量超過・プライベートブラウズ対策）
function safeReadStorageJson(key, fallbackValue) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null || raw === '') return fallbackValue;
        const parsed = JSON.parse(raw);
        if (parsed === null || typeof parsed !== 'object') return fallbackValue;
        if (Array.isArray(fallbackValue) !== Array.isArray(parsed)) return fallbackValue;
        return parsed;
    } catch (err) {
        console.warn(`Storage read failed (${key}):`, err);
        return fallbackValue;
    }
}

function safeWriteStorageJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (err) {
        console.warn(`Storage write failed (${key}):`, err);
        return false;
    }
}

// ゲームごとのデフォルト目標値（初心者向け）
const DEFAULT_GOALS = {
    'make10': 60,
    'math_add_easy': 60,
    'math_add_hard': 60,
    'math_sub_easy': 60,
    'math_sub_hard': 60,
    'math_multi': 100,
    'math_div': 100,
    'rain_math': 100,
    'clock_read': 180,
    'triangle_angle': 180,
    'katakana': 60,
    'alphabet': 90,
    'romaji_hole': 120,
    'rain_vowel': 100,
    'rain_consonant': 100,
    'touch25': 60,
    'tsumitsumi': 10,
    'memory': 120,
    'youji': 60,
    'shopping': 90,
    'memory_route': 300,
    'shopping_mission_brain': 180,
    'attention_dual_task': 50,
    'water': 90,
    'rail': 300,
    'daily_english': 180,
    'frac_add_easy': 120,
    'frac_add_hard': 300,
    'frac_sub_easy': 120,
    'frac_sub_hard': 300,
    'frac_multi': 300,
    'math_strike': 200,
    'enogu_creator': 60,
    'eigo_nakama': 100,
    'eiyou_balance': 70,
    'math_molkky': 100,
    'kakezan_maze': 180
};

// 旧「eawase」は、一覧・全国ランキングとも memory.html の記録として扱われていた。
// youji.html とは分離し、既存データは memory へ移行する。
function migrateLegacyEawaseId() {
    const oldId = 'eawase';
    const newId = 'memory';
    const userMapKeys = [STORAGE_KEY, GOAL_KEY, REWARDED_KEY, PARENT_BONUS_KEY];

    userMapKeys.forEach(key => {
        const data = safeReadStorageJson(key, null);
        if (!data || Array.isArray(data)) return;

        let changed = false;
        Object.values(data).forEach(userData => {
            if (!userData || typeof userData !== 'object' || Array.isArray(userData)) return;
            if (!Object.prototype.hasOwnProperty.call(userData, oldId)) return;

            if (!Object.prototype.hasOwnProperty.call(userData, newId)) {
                userData[newId] = userData[oldId];
            }
            delete userData[oldId];
            changed = true;
        });

        if (changed) safeWriteStorageJson(key, data);
    });

    const playLogs = safeReadStorageJson(PLAY_LOG_KEY, null);
    if (playLogs && !Array.isArray(playLogs)) {
        let changed = false;
        Object.values(playLogs).forEach(userLogs => {
            if (!Array.isArray(userLogs)) return;
            userLogs.forEach(entry => {
                if (entry && entry.gameId === oldId) {
                    entry.gameId = newId;
                    changed = true;
                }
            });
        });
        if (changed) safeWriteStorageJson(PLAY_LOG_KEY, playLogs);
    }

    const parentPicks = safeReadStorageJson(PARENT_PICKS_KEY, null);
    if (Array.isArray(parentPicks) && parentPicks.includes(oldId)) {
        const migratedPicks = [...new Set(parentPicks.map(id => id === oldId ? newId : id))];
        safeWriteStorageJson(PARENT_PICKS_KEY, migratedPicks.slice(0, 2));
    }
}

migrateLegacyEawaseId();

// --- 共通ヘルパー関数 ---
function getUserNames() {
    // ポイント、記録、株保有者などから全ユーザー名を収集
    const points = safeReadStorageJson(POINT_KEY, {});
    const records = safeReadStorageJson(STORAGE_KEY, {});
    const stocks = safeReadStorageJson(STOCK_KEY, {});

    const users = new Set([
        ...Object.keys(points),
        ...Object.keys(records),
        ...Object.keys(stocks)
    ]);
    return Array.from(users).sort();
}

// アクティブユーザーを取得（存在しない場合は既存last_userキーもフォールバック参照）
function getActiveUser(fallbackToFirst = false) {
    const users = getUserNames();
    if (users.length === 0) return '';

    for (let i = 0; i < LAST_USER_STORAGE_KEYS.length; i++) {
        try {
            const candidate = localStorage.getItem(LAST_USER_STORAGE_KEYS[i]);
            if (candidate && users.includes(candidate)) {
                return candidate;
            }
        } catch (err) {
            console.warn('Active user read failed:', err);
        }
    }
    return fallbackToFirst ? users[0] : '';
}

// アクティブユーザーを共通記憶に保存する
function setActiveUser(userName) {
    const name = String(userName || '').trim();
    try {
        if (name) {
            localStorage.setItem(ACTIVE_USER_KEY, name);
        } else {
            localStorage.removeItem(ACTIVE_USER_KEY);
        }
    } catch (err) {
        console.warn('Active user write failed:', err);
    }
}

const USER_MAP_STORAGE_KEYS = [
    'papan_records_v1',
    'papan_goals_v1',
    'papan_auto_goals_v1',
    'papan_points_v1',
    'papan_donguri_v1',
    'papan_rewarded_goals_v1',
    'papan_stamps_v3',
    'papan_collection_v1',
    'papan_stocks_v1',
    'papan_avatar_v1',
    'papan_daily_mission_v1',
    'papan_my_sheep_v3',
    'papan_play_log_v1',
    'papan_parent_bonus_v1',
    'papan_labo_records_v1',
    'papan_labo2_records_v1',
    'papan_labo3_records_v1',
    'papan_learning_labo_records_v1',
    'papan_crossword_progress_v2',
    'missionStock',
    'currentPosition'
];

const USER_SUFFIX_KEY_PREFIXES = [
    'papan_dungeon_v1_',
    'papan_kanji_dungeon_v2_',
    'papan_bunsu_progress_v1_',
    'papan_shousu_progress_v1_',
    'papan_warisan_progress_v1_',
    'papan_wariai_progress_v1_',
    'papan_bunpo_progress_v1_',
    'papan_kanji_mastered_v1_',
    'papan_job_progress_v1_',
    'papan_presentation_v1_'
];

const LAST_USER_STORAGE_KEYS = [
    ACTIVE_USER_KEY,
    'papan_dashboard_last_user',
    'papan_learning_labo_last_user',
    'papan_crossword_last_user'
];

// 新規ユーザーを正式に登録する
function registerUser(userName) {
    const name = String(userName || '').trim();
    if (!name) return false;
    const points = safeReadStorageJson(POINT_KEY, {});
    if (!Object.prototype.hasOwnProperty.call(points, name)) {
        points[name] = 0;
        safeWriteStorageJson(POINT_KEY, points);
    }
    setAutoGoalEnabled(name, true);
    ensureDefaultGoalsForUser(name);
    return true;
}

// ユーザー名を変更し、全保存データ・動的進捗キーを引き継ぐ
function renameUser(oldName, newName) {
    const src = String(oldName || '').trim();
    const nextName = String(newName || '').trim();
    if (!src || !nextName) return { ok: false, reason: 'なまえを入力してください。' };
    if (src === nextName) return { ok: false, reason: '同じなまえです。' };
    if (getUserNames().includes(nextName)) {
        return { ok: false, reason: '同じなまえのユーザーがすでに存在します。' };
    }

    USER_MAP_STORAGE_KEYS.forEach(key => {
        const data = safeReadStorageJson(key, null);
        if (!data || Array.isArray(data)) return;
        if (!Object.prototype.hasOwnProperty.call(data, src)) return;
        data[nextName] = data[src];
        delete data[src];
        safeWriteStorageJson(key, data);
    });

    const weekly = safeReadStorageJson('sugoroku_weekly_v1', null);
    if (weekly && weekly.completedBy && Object.prototype.hasOwnProperty.call(weekly.completedBy, src)) {
        weekly.completedBy[nextName] = weekly.completedBy[src];
        delete weekly.completedBy[src];
        safeWriteStorageJson('sugoroku_weekly_v1', weekly);
    }

    USER_SUFFIX_KEY_PREFIXES.forEach(prefix => {
        try {
            const oldKey = prefix + src;
            const val = localStorage.getItem(oldKey);
            if (val !== null) {
                localStorage.setItem(prefix + nextName, val);
                localStorage.removeItem(oldKey);
            }
        } catch (err) {
            console.warn('Dynamic key rename failed:', err);
        }
    });

    LAST_USER_STORAGE_KEYS.forEach(key => {
        try {
            if (localStorage.getItem(key) === src) {
                localStorage.setItem(key, nextName);
            }
        } catch (err) {
            console.warn('Last user key update failed:', err);
        }
    });

    return { ok: true };
}

// ユーザーと関連する全保存データを削除する
function deleteUser(userName) {
    const target = String(userName || '').trim();
    if (!target) return false;

    USER_MAP_STORAGE_KEYS.forEach(key => {
        const data = safeReadStorageJson(key, null);
        if (!data || Array.isArray(data)) return;
        if (!Object.prototype.hasOwnProperty.call(data, target)) return;
        delete data[target];
        safeWriteStorageJson(key, data);
    });

    const weekly = safeReadStorageJson('sugoroku_weekly_v1', null);
    if (weekly && weekly.completedBy && Object.prototype.hasOwnProperty.call(weekly.completedBy, target)) {
        delete weekly.completedBy[target];
        safeWriteStorageJson('sugoroku_weekly_v1', weekly);
    }

    USER_SUFFIX_KEY_PREFIXES.forEach(prefix => {
        try {
            localStorage.removeItem(prefix + target);
        } catch (err) {
            console.warn('Dynamic key delete failed:', err);
        }
    });

    LAST_USER_STORAGE_KEYS.forEach(key => {
        try {
            if (localStorage.getItem(key) === target) {
                localStorage.removeItem(key);
            }
        } catch (err) {
            console.warn('Last user key remove failed:', err);
        }
    });

    return true;
}

function getUserPoints(userName) {
    const points = safeReadStorageJson(POINT_KEY, {});
    return points[userName] || 0;
}

function addPoints(userName, amount) {
    if (!userName || amount <= 0) return;
    const points = safeReadStorageJson(POINT_KEY, {});
    points[userName] = (points[userName] || 0) + amount;
    safeWriteStorageJson(POINT_KEY, points);
}

function spendPoints(userName, amount) {
    const points = safeReadStorageJson(POINT_KEY, {});
    const current = points[userName] || 0;
    if (current >= amount) {
        points[userName] = current - amount;
        safeWriteStorageJson(POINT_KEY, points);
        return true;
    }
    return false;
}

// どんぐり（第2通貨）の処理
const DONGURI_KEY = 'papan_donguri_v1';
function addDonguri(userName, amount) {
    if (!userName || amount <= 0) return;
    const db = safeReadStorageJson(DONGURI_KEY, {});
    db[userName] = (db[userName] || 0) + amount;
    safeWriteStorageJson(DONGURI_KEY, db);
}
function spendDonguri(userName, amount) {
    const db = safeReadStorageJson(DONGURI_KEY, {});
    const current = db[userName] || 0;
    if (current >= amount) {
        db[userName] = current - amount;
        safeWriteStorageJson(DONGURI_KEY, db);
        return true;
    }
    return false;
}
function getUserDonguri(userName) {
    const db = safeReadStorageJson(DONGURI_KEY, {});
    return db[userName] || 0;
}

// 記録・目標設定関係
function getAllRecords() { return safeReadStorageJson(STORAGE_KEY, {}); }
function getAllGoals() { return safeReadStorageJson(GOAL_KEY, {}); }

function getAutoGoalSettings() {
    return safeReadStorageJson(AUTO_GOAL_KEY, {});
}

// ユーザー作成時はデフォルトでオート設定ON（明示的にfalseが保存されている場合のみOFF）
function isAutoGoalEnabled(userName) {
    if (!userName) return false;
    const settings = getAutoGoalSettings();
    if (!Object.prototype.hasOwnProperty.call(settings, userName)) {
        settings[userName] = true;
        safeWriteStorageJson(AUTO_GOAL_KEY, settings);
        return true;
    }
    return settings[userName] !== false;
}

function setAutoGoalEnabled(userName, enabled) {
    if (!userName) return;
    const settings = getAutoGoalSettings();
    settings[userName] = Boolean(enabled);
    safeWriteStorageJson(AUTO_GOAL_KEY, settings);
}

// ユーザーの目標が未設定のゲームに対して初期目標（または推奨目標）を自動補完する
function ensureDefaultGoalsForUser(userName, gameIds = Object.keys(DEFAULT_GOALS)) {
    if (!userName || !isAutoGoalEnabled(userName)) return [];
    const userGoals = getAllGoals()[userName] || {};
    const missingGameIds = gameIds.filter(gameId => {
        const val = userGoals[gameId];
        return val === undefined || val === null || val === '';
    });
    if (missingGameIds.length === 0) return [];
    return applyRecommendedGoals(userName, missingGameIds);
}

function calculateRecommendedGoal(gameId, recordValue, goalValue) {
    const info = GAME_LIST[gameId];
    if (!info || !Object.prototype.hasOwnProperty.call(DEFAULT_GOALS, gameId)) return null;

    const record = parseFloat(recordValue);
    const goal = parseFloat(goalValue);
    const hasRecord = !Number.isNaN(record);
    const hasGoal = !Number.isNaN(goal);

    let isAchieved = false;
    if (hasRecord) {
        if (!hasGoal) {
            isAchieved = true;
        } else if (info.type === 'score') {
            isAchieved = record >= goal;
        } else if (info.type === 'time') {
            isAchieved = record <= goal;
        }
    }

    if (isAchieved) {
        if (info.type === 'score') {
            const increase = Math.max(record * 0.01, 1);
            return Math.ceil(record + increase);
        }

        const decrease = Math.max(record * 0.01, 0.1);
        return Math.max(parseFloat((record - decrease).toFixed(1)), 0);
    }

    if (!hasRecord && !hasGoal) return DEFAULT_GOALS[gameId];
    return null;
}

function applyRecommendedGoals(userName, gameIds = Object.keys(DEFAULT_GOALS)) {
    if (!userName) return [];

    const userRecords = getAllRecords()[userName] || {};
    const allGoals = getAllGoals();
    if (!allGoals[userName]) allGoals[userName] = {};
    const userGoals = allGoals[userName];
    const changedGoals = [];

    gameIds.forEach(gameId => {
        const newGoal = calculateRecommendedGoal(gameId, userRecords[gameId], userGoals[gameId]);
        if (newGoal === null || parseFloat(userGoals[gameId]) === newGoal) return;

        userGoals[gameId] = newGoal;
        changedGoals.push({ gameId, value: newGoal });
    });

    if (changedGoals.length > 0) {
        safeWriteStorageJson(GOAL_KEY, allGoals);
    }
    return changedGoals;
}

function saveGoal(userName, gameId, value) {
    const goals = getAllGoals();
    if (!goals[userName]) goals[userName] = {};
    goals[userName][gameId] = value;
    safeWriteStorageJson(GOAL_KEY, goals);
}

function getAllStamps() { return safeReadStorageJson(STAMP_KEY, {}); }

// --- 日替わりミッション機能 (3つ版) ---

// ミッション対象にするゲームIDリスト
const DAILY_MISSION_CANDIDATES = [
    'make10',         // あわせて10
    'math_add_hard',  // 足し算（繰り上がり）
    'math_sub_easy',  // 引き算
    'math_sub_hard',  // 引き算（繰り下がり）
    'math_multi',     // 九九
    'clock_read',     // 時計
    'triangle_angle', // 三角形
    'katakana',       // カタカナ
    'alphabet',       // アルファベット
    'romaji_hole',    // ローマ字
    'shopping',       // おかいもの
    'shopping_mission_brain', // かいものミッション
    'rain_math',      // あめふり算数
    'daily_english',  // まいにちえいご
    'water', // 水槽パズル
    'frac_add_easy', // 分数足し算
    'frac_sub_easy', // 分数引き算
    'rain_consonant', // あめふり子音
    'rain_vowel', // あめふり母音
    'tsumitsumi', // 漢字つみつみ
    'math_div',   // わりざん
    'math_molkky', // ひきざんモルック
    'job_quiz', // おしごとクイズ
];

const DAILY_MISSION_KEY = 'papan_daily_mission_v1';
function getDailyMissionData() { return safeReadStorageJson(DAILY_MISSION_KEY, {}); }
// Xorshiftアルゴリズムによるシード付き乱数生成器
class SeededRandom {
    constructor(seed) {
        // LCG (Linear Congruential Generator) で初期状態を撹拌する
        // これにより、seedが1違うだけでも全く異なる初期状態を作り出す
        let s = seed;
        const nextLCG = () => {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s;
        };

        this.x = nextLCG();
        this.y = nextLCG();
        this.z = nextLCG();
        this.w = nextLCG();
    }

    // 0以上1未満の乱数を返す
    next() {
        let t = this.x ^ (this.x << 11);
        this.x = this.y; this.y = this.z; this.z = this.w;
        this.w = (this.w ^ (this.w >>> 19)) ^ (t ^ (t >>> 8));
        return (this.w >>> 0) / 4294967296;
    }
}

function getTodayMissionIds() {
    const today = getTodayString();
    // 日付文字列からシード値を生成 (例: 2024-02-09 -> 20240209)
    const seed = parseInt(today.replace(/-/g, ''));

    // その日のシードで乱数生成器を初期化
    const rng = new SeededRandom(seed);

    // 候補リストをコピー
    const candidates = [...DAILY_MISSION_CANDIDATES];

    // Fisher-Yates シャッフル
    for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(rng.next() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }

    // 先頭3つを取得 (重複なし)
    return candidates.slice(0, 3);
}
function checkMissionStatus(userName, gameId) {
    const today = getTodayString();
    const targets = getTodayMissionIds();
    if (!targets.includes(gameId)) return { isTarget: false, isCleared: false };

    // クリア済みかチェック
    const data = getDailyMissionData();
    const userMissions = data[userName] || {};
    const clearedDate = userMissions[gameId];

    return { isTarget: true, isCleared: (clearedDate === today) };
}
function setDailyMissionCompleted(userName, gameId) {
    const data = getDailyMissionData();
    if (!data[userName]) data[userName] = {};
    data[userName][gameId] = getTodayString();
    safeWriteStorageJson(DAILY_MISSION_KEY, data);
}

// （オプション）トップページ用ウィジェット表示（コンパクト・1行版）
function showDailyMissionWidget(elementId) {
    const targets = getTodayMissionIds();
    const BONUS_PT = 150; // 表記用

    let htmlList = targets.map(id => {
        const info = GAME_LIST[id];
        const name = info ? info.name : id;
        const url = info && info.url ? info.url : '#';
        // ゲーム名のチップ (リンク化 + クラス付与)
        return `<a href="${url}" class="daily-mission-chip" data-game-id="${id}" data-game-name="${name}" style="display:inline-block; background:white; color:#e65100; padding:2px 8px; margin-left:5px; border-radius:10px; font-size:12px; border:1px solid #ffcc80; white-space:nowrap; text-decoration:none; box-shadow:0 1px 2px rgba(0,0,0,0.1);">${name}</a>`;
    }).join('');

    // 横並びコンテナ (flexbox) + hover用のスタイルを追加
    const html = `
        <style>
            .daily-mission-chip {
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .daily-mission-chip:hover {
                transform: scale(1.05) translateY(-1px);
                box-shadow: 0 3px 6px rgba(0,0,0,0.15) !important;
            }
        </style>
        <div style="background:#fff3e0; padding:8px 5px; border-radius:8px; margin:5px auto; max-width:95%; overflow-x:auto; white-space:nowrap; -webkit-overflow-scrolling: touch; border:1px dashed #ffb74d;">
            <div id="daily-mission-inner" style="display:inline-flex; align-items:center; flex-wrap:nowrap; white-space:nowrap;">
                <span style="font-weight:bold; color:#bf360c; font-size:12px; margin-right:5px;">📅 きょうのボーナスコンテンツ(ひとつ+${BONUS_PT}):</span>
                ${htmlList}
            </div>
        </div>
    `;

    const container = document.getElementById(elementId);
    if (container) container.innerHTML = html;
}


// --- 市場関連・日付計算 ---
function getMarketData() {
    let market = safeReadStorageJson(MARKET_KEY, null);
    if (!market || Array.isArray(market)) {
        const initialPrices = {};
        const initialLastPrices = {};
        for (let key in STOCK_MASTER) {
            initialPrices[key] = STOCK_MASTER[key].initPrice;
            initialLastPrices[key] = STOCK_MASTER[key].initPrice;
        }
        market = { prices: initialPrices, lastPrices: initialLastPrices, news: "ぱぱん証券、本日オープン！", trend: { 'motor': 0, 'food': 0, 'tech': 0 }, lastUpdate: "" };
        safeWriteStorageJson(MARKET_KEY, market);
    }

    if (!market.prices || typeof market.prices !== 'object') market.prices = {};
    if (!market.lastPrices || typeof market.lastPrices !== 'object') market.lastPrices = {};
    if (!market.trend || typeof market.trend !== 'object') market.trend = { 'motor': 0, 'food': 0, 'tech': 0 };

    // データ構造のマイグレーション（後から銘柄を追加した場合の対応）
    for (let key in STOCK_MASTER) {
        if (market.prices[key] === undefined) {
            market.prices[key] = STOCK_MASTER[key].initPrice;
            market.lastPrices[key] = STOCK_MASTER[key].initPrice;
        }
    }

    return market;
}

function getDaysDiff(dateStr1, dateStr2) {
    const d1 = new Date(dateStr1);
    const d2 = new Date(dateStr2);
    const diffTime = d2 - d1;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
}

// 外部データ（Google Sheets）を取得する
async function fetchRealMarketData() {
    if (!REAL_MARKET_URL) return null;

    try {
        const res = await fetch(REAL_MARKET_URL);
        if (!res.ok) throw new Error('Network response was not ok');
        const text = await res.text();

        // CSVパース: 期待する形式は "Key,Value" のリスト
        // 例: 
        // NI225,38500
        // SP500,5100
        const rows = text.split('\n');
        const data = {};
        rows.forEach(row => {
            const cols = row.split(',');
            if (cols.length >= 2) {
                const key = cols[0].trim();
                const val = parseFloat(cols[1].trim());
                if (key && !isNaN(val)) {
                    data[key] = val;
                }
            }
        });
        return data;
    } catch (e) {
        console.warn("Real market fetch failed:", e);
        return null; // 失敗時はnullを返す（ランダム変動にフォールバック）
    }
}

// Asyncに変更
async function checkAndAdvanceDate() {
    const today = getTodayString();
    let market = getMarketData();

    // 同日内の2回目以降のアクセスでは不要な外部CSV通信を行わない
    if (market.lastUpdate === today) {
        return null;
    }

    // 日付変更チェック（配当や通常銘柄の変動）
    let daysElapsed = market.lastUpdate ? getDaysDiff(market.lastUpdate, today) : 0;
    if (daysElapsed < 0) daysElapsed = 1;

    const realData = await fetchRealMarketData();
    return await updateMarketDay(today, daysElapsed, realData);
}

// Asyncに変更
async function updateMarketDay(todayStr, daysElapsed, preFetchedRealData = null) {
    const market = getMarketData();
    market.lastPrices = { ...market.prices };

    // リアルデータの取得（checkAndAdvanceDateから渡されていればそれを使う）
    const realData = preFetchedRealData || await fetchRealMarketData();

    const prevRealDataKey = 'papan_real_market_prev_v1';
    let prevRealData = safeReadStorageJson(prevRealDataKey, {});

    // ニュース決定ロジック
    const eventRoll = Math.random();
    if (eventRoll < 0.1) { market.news = "【特報】新型エンジンが大発明！自動車株が急上昇！"; market.trend['motor'] = 0.1; }
    else if (eventRoll < 0.2) { market.news = "【悲報】どんぐりが不作... 食品株に影響か"; market.trend['food'] = -0.1; }
    else if (eventRoll < 0.3) { market.news = "【朗報】どんぐりによる健康効果が発表され、食品株に追い風！"; market.trend['food'] = 0.1; }
    else if (eventRoll < 0.4) { market.news = "【IT】次世代ゲーム機が大コケ。IT株が暴落の危機"; market.trend['tech'] = -0.3; }
    else if (eventRoll < 0.5) { market.news = "【IT】AIがすごい発明！IT株に買い注文殺到！"; market.trend['tech'] = 0.4; }
    else if (eventRoll < 0.6) { market.news = "【自動車】補助金の減少が決定し、需要の先細りが懸念される"; market.trend['motor'] = -0.09; }
    else if (eventRoll < 0.7) { market.news = "【利上げ】金利上昇によりディフェンシブ銘柄に買いが集まる"; market.trend['food'] = 0.05; }
    else { market.news = "本日は穏やかな市場です。"; market.trend = { 'motor': 0, 'food': 0, 'tech': 0 }; }

    // ▼ 暴落時の救済（強制反発）ロジック ▼
    // 個別ニュースが割り当てられたかを判定 (ランダムニュースの指定を常に優先するため)
    const isMotorNews = (eventRoll < 0.1) || (eventRoll >= 0.5 && eventRoll < 0.6);
    const isFoodNews = (eventRoll >= 0.1 && eventRoll < 0.3) || (eventRoll >= 0.6 && eventRoll < 0.7);
    const isTechNews = (eventRoll >= 0.3 && eventRoll < 0.5);

    // 自動車: initPriceの25% (125) 以下の場合、個別ニュースがなければ無条件で上昇トレンドへ
    if (!isMotorNews && market.prices['motor'] <= STOCK_MASTER['motor'].initPrice * 0.25) {
        market.trend['motor'] = 0.1;
    }
    // 食品: initPriceの20% (100) 以下の場合
    if (!isFoodNews && market.prices['food'] <= STOCK_MASTER['food'].initPrice * 0.20) {
        market.trend['food'] = 0.1;
    }
    // IT: initPriceの15% (1.5) 以下の場合
    if (!isTechNews && market.prices['tech'] <= STOCK_MASTER['tech'].initPrice * 0.15) {
        market.trend['tech'] = 0.2; // ボラティリティ分を考慮し強めに設定
    }
    // ▲ 救済ロジック ここまで ▲

    // リアル連動ニュースの上書き
    if (realData) {
        // もしリアルデータが取れていれば、ニュースもそれっぽくする
        market.news += " (世界市場データ受信中)";
    }

    market.lastUpdate = todayStr;

    for (let id in STOCK_MASTER) {
        const info = STOCK_MASTER[id];
        let newPrice = market.prices[id];
        let changeRate = 0;
        let isRealDataApplied = false;

        // ★ リアル連動銘柄の場合
        if (info.type === 'linked' && realData && realData[info.linkage]) {
            const currentReal = realData[info.linkage];

            // 修正: 変化率ではなく、実数 ÷ divisor で価格を決定する
            // 例: 日経38500円 ÷ 100 = 385ポイント
            if (info.divisor) {
                newPrice = Math.floor(currentReal / info.divisor);
                isRealDataApplied = true;

                // 変動幅の計算（表示用などで使うかも）
                /* 
                   ここは絶対値で決まるので changeRate の計算は厳密には不要だが、
                   ニュース判定などで急激な変動があったかを検知したければ計算してもよい。
                   今回はシンプルに価格代入のみ。
                */
            }
        }

        // リアルデータが適用されなかった場合（通常銘柄 or 取得失敗時）
        if (!isRealDataApplied) {
            changeRate = (market.trend[id] || 0) + (info.bias || 0) + ((Math.random() * info.volatility * 2) - info.volatility);
            let currentPrice = market.prices[id];
            newPrice = Math.floor(currentPrice * (1 + changeRate));

            // 修正: 上昇トレンドなのに価格が変わらない（1のままなど）場合、最低でも+1する
            if (changeRate > 0 && newPrice <= currentPrice) {
                newPrice = currentPrice + 1;
            }
        }

        market.prices[id] = newPrice < 1 ? 1 : newPrice;
    }

    // 今日のリアルデータを「前回データ」として保存（明日の比較用）
    if (realData) {
        // 既存データとマージして保存
        const merged = { ...prevRealData, ...realData };
        safeWriteStorageJson(prevRealDataKey, merged);
    }

    safeWriteStorageJson(MARKET_KEY, market);
    return daysElapsed > 0 ? distributeDividends(daysElapsed) : [];
}

function distributeDividends(days) {
    const market = getMarketData();
    const allStocks = safeReadStorageJson(STOCK_KEY, {});
    let report = [];
    const pointDividendCap = Math.min(days * DAILY_POINT_DIVIDEND_CAP, POINT_DIVIDEND_RECEIVE_CAP);
    for (let user in allStocks) {
        let totalP = 0, totalD = 0;
        for (let id in allStocks[user]) {
            let stockData = allStocks[user][id];
            const count = (typeof stockData === 'object' && stockData !== null) ? stockData.count : stockData;
            if (count > 0) {
                const info = STOCK_MASTER[id];
                const div = Math.floor(market.prices[id] * count * info.dividendRate * days);
                if (div > 0) info.currency === 'point' ? totalP += div : totalD += div;
            }
        }
        const rawTotalP = totalP;
        if (totalP > pointDividendCap) totalP = pointDividendCap;
        if (totalP > 0 || totalD > 0) {
            addPoints(user, totalP); addDonguri(user, totalD);
            const cappedText = rawTotalP > totalP ? ` (pt配当は上限${totalP}ptまで)` : '';
            report.push(`${user}さんに 配当: ${totalP}pt / ${totalD}🌰${days > 1 ? ` (${days}日分!)` : ''}${cappedText}`);
        }
    }
    return report;
}

// --- 株・取引システム ---

// ユーザーの持っている株のリストを取得する
function getUserStocks(userName) {
    const allStocks = safeReadStorageJson(STOCK_KEY, {});
    let stocks = allStocks[userName] || {};
    let isMigrated = false;
    const market = getMarketData();

    // 旧データ（数値のみ）のマイグレーション
    for (let id in stocks) {
        if (typeof stocks[id] === 'number') {
            const currentPrice = market.prices[id] || (STOCK_MASTER[id] ? STOCK_MASTER[id].initPrice : 0);
            stocks[id] = { count: stocks[id], avgPrice: currentPrice };
            isMigrated = true;
        }
    }

    if (isMigrated) {
        allStocks[userName] = stocks;
        safeWriteStorageJson(STOCK_KEY, allStocks);
    }

    return stocks;
}

// 株を買う関数
function buyStock(userName, stockId, amount) {
    const market = getMarketData();
    const info = STOCK_MASTER[stockId];
    // 今の株価 × 買う数
    const cost = market.prices[stockId] * amount;

    // お金（ポイント or どんぐり）が足りるかチェックして支払う
    let success = false;
    if (info.currency === 'point') {
        success = spendPoints(userName, cost);
    } else {
        success = spendDonguri(userName, cost);
    }

    // 支払いができたら、株を増やす
    if (success) {
        const allStocks = safeReadStorageJson(STOCK_KEY, {});
        if (!allStocks[userName]) allStocks[userName] = {};

        let currentData = allStocks[userName][stockId] || { count: 0, avgPrice: 0 };
        // 旧データのマイグレーション
        if (typeof currentData === 'number') {
            currentData = { count: currentData, avgPrice: market.prices[stockId] };
        }

        const newCount = currentData.count + amount;
        // 平均取得単価の計算: ( (現在の平均単価 × 保有数) + (今回の株価 × 購入数) ) / (保有数 + 購入数)
        const currentTotal = currentData.avgPrice * currentData.count;
        const newTotal = currentTotal + cost;
        const newAvgPrice = Math.floor(newTotal / newCount);

        allStocks[userName][stockId] = { count: newCount, avgPrice: newAvgPrice };
        safeWriteStorageJson(STOCK_KEY, allStocks);
        return true;
    }
    return false; // お金が足りなかったとき
}

// 株を売る関数
function sellStock(userName, stockId, amount) {
    const allStocks = safeReadStorageJson(STOCK_KEY, {});
    let currentData = allStocks[userName]?.[stockId] || { count: 0, avgPrice: 0 };

    // 旧データのマイグレーション
    if (typeof currentData === 'number') {
        const market = getMarketData();
        currentData = { count: currentData, avgPrice: market.prices[stockId] };
    }

    const currentHoldings = currentData.count;

    // 持っている株が、売る数より多いかチェック
    if (currentHoldings >= amount) {
        // 株を減らす
        const newCount = currentHoldings - amount;
        // 0になったら平均単価は0にリセット
        allStocks[userName][stockId] = {
            count: newCount,
            avgPrice: newCount === 0 ? 0 : currentData.avgPrice
        };
        safeWriteStorageJson(STOCK_KEY, allStocks);

        // お金を増やす
        const market = getMarketData();
        const price = market.prices[stockId];
        const gain = price * amount;
        const info = STOCK_MASTER[stockId];

        if (info.currency === 'point') {
            addPoints(userName, gain);
        } else {
            addDonguri(userName, gain);
        }
        return true;
    }
    return false; // 持っている株が足りないとき
}
// ▲▲▲ ここまで ▲▲▲


// --- スタンプ・レコード ---
function formatLocalDate(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date();
    return `${d.getFullYear()}-${('0' + (d.getMonth() + 1)).slice(-2)}-${('0' + d.getDate()).slice(-2)}`;
}
function getTodayString() {
    return formatLocalDate(new Date());
}
// 旧形式（ファイル名のみ）のスタンプパスを現行の配置先へ解決する
function resolveStampImagePath(imageName) {
    if (!imageName) return imageName;
    if (imageName.includes('/')) return imageName;
    return `images/characters/${imageName}`;
}
function setStamp(userName, dateStr, imageName) {
    const allStamps = getAllStamps();
    if (!allStamps[userName]) allStamps[userName] = {};
    allStamps[userName][dateStr] = resolveStampImagePath(imageName);
    safeWriteStorageJson(STAMP_KEY, allStamps);
}
function toggleStamp(userName, dateStr, forceAdd = false) {
    const allStamps = getAllStamps();
    const current = allStamps[userName] ? allStamps[userName][dateStr] : null;
    if (forceAdd || !current) setStamp(userName, dateStr, 'images/characters/hi-an-192.webp');
    else { delete allStamps[userName][dateStr]; safeWriteStorageJson(STAMP_KEY, allStamps); }
}

function removeStamp(userName, dateStr) {
    const allStamps = getAllStamps();
    if (allStamps[userName]) {
        delete allStamps[userName][dateStr];
        safeWriteStorageJson(STAMP_KEY, allStamps);
    }
}

function saveRecord(userName, gameId, value) {
    const records = getAllRecords();
    if (!records[userName]) records[userName] = {};
    const currentBest = records[userName][gameId];
    const gameType = GAME_LIST[gameId]?.type || 'score';
    let isNew = currentBest === undefined || (gameType === 'score' ? parseFloat(value) > parseFloat(currentBest) : parseFloat(value) < parseFloat(currentBest));
    if (isNew) { records[userName][gameId] = value; safeWriteStorageJson(STORAGE_KEY, records); }
    return isNew;
}

// 目標達成チェック＆ポイント付与（修正・強化版）
function checkAndAwardPoints(userName, gameId, currentRecord) {
    // 必要なキーや関数が存在しない場合の安全策
    const _POINT_KEY = (typeof POINT_KEY !== 'undefined') ? POINT_KEY : 'papan_points';
    const _REWARDED_KEY = (typeof REWARDED_KEY !== 'undefined') ? REWARDED_KEY : 'papan_rewarded_goals';
    const _getAllGoals = (typeof getAllGoals === 'function') ? getAllGoals : () => {
        const _GOAL_KEY = (typeof GOAL_KEY !== 'undefined') ? GOAL_KEY : 'papan_goals';
        return safeReadStorageJson(_GOAL_KEY, {});
    };

    const goals = _getAllGoals();
    let userGoal = goals[userName]?.[gameId];

    // オート設定がONでまだ目標が未設定なら、初期目標（DEFAULT_GOALS）を自動でセットして判定に使う
    if ((userGoal === undefined || userGoal === null || userGoal === '') && typeof isAutoGoalEnabled === 'function' && isAutoGoalEnabled(userName)) {
        if (Object.prototype.hasOwnProperty.call(DEFAULT_GOALS, gameId)) {
            userGoal = DEFAULT_GOALS[gameId];
            if (!goals[userName]) goals[userName] = {};
            goals[userName][gameId] = userGoal;
            const _GOAL_KEY = (typeof GOAL_KEY !== 'undefined') ? GOAL_KEY : 'papan_goals_v1';
            safeWriteStorageJson(_GOAL_KEY, goals);
        }
    }

    // 目標が設定されていなければ終了
    if (!userGoal) return 0;

    const allPoints = safeReadStorageJson(_POINT_KEY, {});
    const allHistory = safeReadStorageJson(_REWARDED_KEY, {});
    const info = GAME_LIST[gameId];

    // 達成判定（タイムなら「以下」、スコアなら「以上」）
    // 数値として比較するために parseFloat を使用
    let isAchieved = false;
    if (info.type === 'time') {
        isAchieved = parseFloat(currentRecord) <= parseFloat(userGoal);
    } else {
        isAchieved = parseFloat(currentRecord) >= parseFloat(userGoal);
    }

    // 「達成している」かつ「まだその目標値で報酬をもらっていない」場合
    // ※parseFloatで数値化して比較することで、"10" と 10 の違いによるミスを防ぐ
    if (isAchieved && allHistory[userName]?.[gameId] !== parseFloat(userGoal)) {
        const reward = 150; // 報酬ポイント

        // ポイント加算
        allPoints[userName] = (allPoints[userName] || 0) + reward;

        // 履歴更新（今の目標値を記録する）
        if (!allHistory[userName]) allHistory[userName] = {};
        allHistory[userName][gameId] = parseFloat(userGoal);

        // 保存
        safeWriteStorageJson(_POINT_KEY, allPoints);
        safeWriteStorageJson(_REWARDED_KEY, allHistory);

        // 自動設定がONなら、更新済みのベスト記録を基準に次の目標へ進める
        if (isAutoGoalEnabled(userName)) {
            applyRecommendedGoals(userName, [gameId]);
        }

        return reward; // 獲得ポイント(150)を返す
    }

    return 0; // 条件を満たさなければ 0 を返す
}

// ★★★ セーブダイアログ (UI改善＆空欄送信防止版) ★★★
// ★★★ セーブダイアログ (UI改善 & 全国ランキング & 日替わりミッション統合版) ★★★
function showSaveDialog(gameId, resultValue, customBasePoint, onComplete) {
    const old = document.getElementById('ranking-overlay');
    if (old) old.remove();

    const gameInfo = GAME_LIST[gameId] || { name: 'このゲーム', unit: '' };
    const users = getUserNames(); // 既存の関数を使用
    const isGlobalRankingEnabled = (typeof window.uploadToWorldRanking === 'function');
    const BONUS_PT = 150; // 日替わりボーナス点

    const overlay = document.createElement('div');
    overlay.id = 'ranking-overlay';
    overlay.style.cssText = `position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 99999; display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; font-family: sans-serif; text-align: center;`;

    const globalNameHtml = isGlobalRankingEnabled ? `
        <div style="background:#e3f2fd; border-radius:10px; padding:10px; margin: 15px 0; border: 1px solid #bbdefb;">
            <p style="margin:0 0 5px 0; font-size:14px; color:#1976d2; font-weight:bold;">🌏 ランキングに のせる？</p>
            <input type="text" id="public-username" maxlength="6" placeholder="みんなにみえるなまえ（6文字まで）" style="padding:8px; font-size:14px; width:90%; border:2px solid #90caf9; border-radius:5px; text-align:center;">
            <p style="margin:5px 0 0 0; font-size:11px; color:#666;">※かかないと 自分だけのきろくになるよ</p>
        </div>
    ` : '';

    // ミッション対象ならヘッダーにアイコンを表示
    let missionHeader = "";
    if (typeof checkMissionStatus === 'function') {
        const targets = getTodayMissionIds();
        if (targets.includes(gameId)) {
            missionHeader = `<div style="background:#ff9800; color:white; font-size:12px; padding:2px 8px; border-radius:10px; display:inline-block; margin-bottom:5px;">📅 今日のボーナス対象</div><br>`;
        }
    }

    overlay.innerHTML = `
        <style>@keyframes flash { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }</style>
        <div style="background:white; color:#333; padding:25px; border-radius:20px; width:90%; max-width:400px; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
            ${missionHeader}
            <h2 style="margin:0 0 10px 0; color:#555; font-size:20px;">${gameInfo.name}</h2>
            <div style="background:#fce4ec; border-radius:10px; padding:15px; margin-bottom:15px;">
                <div style="font-size:14px; color:#880e4f;">今回のきろく</div>
                <div style="font-size:36px; font-weight:bold; color:#e91e63;">${resultValue} <span style="font-size:16px;">${gameInfo.unit}</span></div>
            </div>
            ${globalNameHtml}
            <div id="user-list" style="margin-bottom:20px;"></div>
            <div style="border-top:2px dashed #eee; padding-top:20px;">
                <p style="margin:0 0 10px 0; font-size:14px; font-weight:bold;">あたらしく 登録する</p>
                <div style="display:flex; justify-content:center; gap:5px;">
                    <input type="text" id="new-username" placeholder="おなまえ" style="padding:10px; font-size:16px; width:60%; border:2px solid #ddd; border-radius:5px;">
                    <button onclick="Ranking.registerNew()" style="padding:10px 20px; font-size:16px; background:#2196F3; color:white; border:none; border-radius:5px; font-weight:bold;">OK</button>
                </div>
            </div>
            <button onclick="document.getElementById('ranking-overlay').remove(); if(typeof Ranking.onComplete === 'function') Ranking.onComplete();" style="margin-top:25px; background:none; border:none; color:#999; text-decoration:underline; cursor:pointer;">とじる</button>
        </div>
    `;

    // ユーザーボタン群をDOM APIで安全に構築（名前内の特殊文字によるXSS・構文破壊防止）
    const userListEl = overlay.querySelector('#user-list');
    const activeUser = getActiveUser();
    const sortedUsers = (activeUser && users.includes(activeUser))
        ? [activeUser, ...users.filter(u => u !== activeUser)]
        : users;

    if (userListEl && sortedUsers.length > 0) {
        const guideP = document.createElement('p');
        guideP.style.cssText = 'margin:10px 0; font-size:14px; color:#666;';
        guideP.textContent = 'きろくする人を選んでね';
        userListEl.appendChild(guideP);

        sortedUsers.forEach(u => {
            const isActive = (u === activeUser);
            const btn = document.createElement('button');
            btn.type = 'button';
            if (isActive) {
                btn.style.cssText = 'display:block; width:88%; margin:6px auto 10px; padding:12px 18px; font-size:18px; cursor:pointer; background:linear-gradient(135deg,#43a047,#2e7d32); color:white; border:2px solid #ffd54f; border-radius:16px; font-weight:bold; box-shadow:0 4px 10px rgba(46,125,50,0.3);';
                const activeLabel = document.createElement('div');
                activeLabel.style.cssText = 'font-size:11px; color:#fff9c4; margin-bottom:2px; font-weight:bold;';
                activeLabel.textContent = '👤 いまの ユーザー（タップでほぞん）';
                btn.appendChild(activeLabel);
                const nameSpan = document.createElement('span');
                nameSpan.textContent = u;
                btn.appendChild(nameSpan);
            } else {
                btn.style.cssText = 'margin:5px; padding:10px 20px; font-size:16px; cursor:pointer; background:#4CAF50; color:white; border:none; border-radius:15px; font-weight:bold; min-width:80px; vertical-align:middle;';
                btn.textContent = u;
            }

            if (typeof checkMissionStatus === 'function') {
                const status = checkMissionStatus(u, gameId);
                if (status.isTarget) {
                    const badgeDiv = document.createElement('div');
                    if (status.isCleared) {
                        badgeDiv.style.cssText = 'font-size:10px; color:#c8e6c9;';
                        badgeDiv.textContent = '★クリア済';
                    } else {
                        badgeDiv.style.cssText = 'font-size:10px; color:#ffeb3b; font-weight:bold; animation: flash 1s infinite;';
                        badgeDiv.textContent = '★ボーナス対象';
                    }
                    btn.appendChild(badgeDiv);
                }
            }

            btn.addEventListener('click', () => Ranking.selectUser(u));
            userListEl.appendChild(btn);
        });
    }

    document.body.appendChild(overlay);

    window.Ranking = {
        onComplete: onComplete,
        selectUser: async (localName) => {
            setActiveUser(localName);
            // 1. 基本ポイント付与 (参加賞)
            const basePoint = (customBasePoint !== undefined) ? customBasePoint : (gameId === 'rail') ? 100 : 30;
            addPoints(localName, basePoint);

            // 2. 記録保存 & 自己ベスト判定
            const isNew = saveRecord(localName, gameId, resultValue);

            // 3. 目標達成ポイント判定
            const earnedPoints = checkAndAwardPoints(localName, gameId, resultValue);

            // 4. プレイログ保存（直近30日分）
            if (typeof savePlayLog === 'function') savePlayLog(localName, gameId);

            // --- ミッションボーナス付与処理 ---
            let missionBonus = 0;
            if (typeof checkMissionStatus === 'function') {
                const status = checkMissionStatus(localName, gameId);
                if (status.isTarget && !status.isCleared) {
                    missionBonus = BONUS_PT;
                    addPoints(localName, missionBonus); // ボーナス加算
                    setDailyMissionCompleted(localName, gameId); // 完了フラグ更新
                }
            }

            // 5. 保護者指定ボーナス付与（日替わりと被った場合は今回スキップ）
            let parentBonus = 0;
            if (missionBonus === 0 && typeof checkAndAwardParentBonus === 'function') {
                parentBonus = checkAndAwardParentBonus(localName, gameId);
            }
            // ----------------------------------------------

            if (typeof toggleStamp === 'function') toggleStamp(localName, getTodayString(), true);

            // オーバーレイを削除する前に公開入力欄の値を読み取る
            const publicInputEl = document.getElementById('public-username');
            const publicInput = publicInputEl ? publicInputEl.value.trim() : '';

            const overlayEl = document.getElementById('ranking-overlay');
            if (overlayEl) overlayEl.remove();
            if (typeof Ranking.onComplete === 'function') Ranking.onComplete(localName);

            // 全国ランキング送信（silent: true で二重アラートを防止し、結果アラートへ統合）
            let sentToRanking = false;
            let rankingUploadFailed = false;
            if (isGlobalRankingEnabled && publicInput !== "") {
                try {
                    sentToRanking = await window.uploadToWorldRanking(gameId, localName, resultValue, publicInput, { silent: true });
                    rankingUploadFailed = !sentToRanking;
                } catch (e) {
                    rankingUploadFailed = true;
                }
            }

            // メッセージ生成
            setTimeout(() => {
                let msg = `${localName}さんの記録として保存しました。\n💰 参加賞 ${basePoint}ポイント GET!`;
                if (isNew) msg = `すごい！ ${localName}さんの\nじこベスト更新！🎉\n💰 参加賞 ${basePoint}ポイント GET!`;

                if (earnedPoints) msg += `\n🎁 目標クリア！さらに ${earnedPoints}ポイント！`;

                // 日替わりミッションボーナス
                if (missionBonus > 0) {
                    msg += `\n\n🎉 デイリーミッション達成！\n特別ボーナス +${missionBonus}ポイント！！`;
                }

                // 保護者指定ボーナス
                if (parentBonus > 0) {
                    msg += `\n\n👪 おうちのかたおすすめコンテンツ！\n特別ボーナス +${parentBonus}ポイント！！`;
                }

                if (sentToRanking) {
                    msg += `\n🌏 全国ランキングに 送信したよ！`;
                } else if (rankingUploadFailed) {
                    msg += `\n⚠️ 全国ランキングへの送信に失敗しました。`;
                } else if (isGlobalRankingEnabled) {
                    msg += `\n🔒 ランキングには 送らなかったよ（ひみつ）`;
                }

                alert(msg);
            }, 100);
        },
        registerNew: () => {
            const name = document.getElementById('new-username').value.trim();
            if (!name) return;
            setAutoGoalEnabled(name, true);
            ensureDefaultGoalsForUser(name);
            Ranking.selectUser(name);
        }
    };
}

function showPointGetDialog(amount, arg2 = null, arg3 = null) {
    let onComplete = null;
    let gameId = null;

    if (typeof arg2 === 'function') {
        onComplete = arg2;
    } else if (typeof arg2 === 'string') {
        gameId = arg2;
    }

    if (typeof arg3 === 'function') {
        onComplete = arg3;
    } else if (typeof arg3 === 'string') {
        gameId = arg3;
    }

    const old = document.getElementById('ranking-overlay');
    if (old) old.remove();
    const users = getUserNames();
    const BONUS_PT = 150;

    // 日替わりミッション対象ゲームならヘッダーバッジを表示
    let missionHeader = "";
    if (gameId && typeof checkMissionStatus === 'function') {
        const targets = getTodayMissionIds();
        if (targets.includes(gameId)) {
            missionHeader = `<div style="background:#ff9800; color:white; font-size:12px; padding:2px 8px; border-radius:10px; display:inline-block; margin-bottom:8px;">📅 今日のボーナス対象</div><br>`;
        }
    }

    const overlay = document.createElement('div');
    overlay.id = 'ranking-overlay';
    overlay.style.cssText = `position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 99999; display: flex; flex-direction: column; justify-content: center; align-items: center; color: white; font-family: sans-serif; text-align: center;`;
    overlay.innerHTML = `<style>@keyframes flash { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }</style><div style="background:white; color:#333; padding:25px; border-radius:20px; width:90%; max-width:400px; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">${missionHeader}<h2>🎁 クリアおめでとう！</h2><div style="background:#fff3e0; border-radius:10px; padding:15px; margin-bottom:20px;"><div>ごほうび</div><div style="font-size:36px; font-weight:bold;">${amount} ポイント</div></div><div id="user-list" style="margin-bottom:20px;"></div><div style="border-top:2px dashed #eee; padding-top:20px;"><p style="margin:0 0 10px 0; font-size:14px; font-weight:bold;">あたらしく 登録する</p><form onsubmit="RankingPoint.registerNew(); return false;" style="display:flex; justify-content:center; gap:5px;"><input type="text" id="new-point-username" maxlength="12" autocomplete="off" placeholder="おなまえ" style="padding:10px; font-size:16px; width:60%; border:2px solid #ddd; border-radius:5px;"><button type="submit" style="padding:10px 20px; font-size:16px; background:#2196F3; color:white; border:none; border-radius:5px; font-weight:bold;">OK</button></form></div><button onclick="document.getElementById('ranking-overlay').remove(); if(typeof RankingPoint.onComplete === 'function') RankingPoint.onComplete();" style="margin-top:20px; background:none; border:none; color:#999; text-decoration:underline; cursor:pointer;">とじる</button></div>`;

    // ユーザーボタン群をDOM APIで安全に構築
    const userListEl = overlay.querySelector('#user-list');
    const activeUser = getActiveUser();
    const sortedUsers = (activeUser && users.includes(activeUser))
        ? [activeUser, ...users.filter(u => u !== activeUser)]
        : users;

    if (userListEl) {
        if (sortedUsers.length === 0) {
            const emptyP = document.createElement('p');
            emptyP.style.color = '#aaa';
            emptyP.textContent = 'まだ ユーザーがいません';
            userListEl.appendChild(emptyP);
        } else {
            sortedUsers.forEach(u => {
                const isActive = (u === activeUser);
                const btn = document.createElement('button');
                btn.type = 'button';
                if (isActive) {
                    btn.style.cssText = 'display:block; width:88%; margin:6px auto 10px; padding:12px 18px; font-size:18px; cursor:pointer; background:linear-gradient(135deg,#fb8c00,#ef6c00); color:white; border:2px solid #ffe082; border-radius:20px; font-weight:bold; box-shadow:0 4px 10px rgba(239,108,0,0.3);';
                    const activeLabel = document.createElement('div');
                    activeLabel.style.cssText = 'font-size:11px; color:#fff8e1; margin-bottom:2px; font-weight:bold;';
                    activeLabel.textContent = '👤 いまの ユーザー（タップでもらう）';
                    btn.appendChild(activeLabel);
                    const nameSpan = document.createElement('span');
                    nameSpan.textContent = u;
                    btn.appendChild(nameSpan);
                } else {
                    btn.style.cssText = 'margin:5px; padding:12px 20px; font-size:18px; cursor:pointer; background:#ff9800; color:white; border:none; border-radius:30px; font-weight:bold; vertical-align:middle;';
                    btn.textContent = u;
                }

                if (gameId && typeof checkMissionStatus === 'function') {
                    const status = checkMissionStatus(u, gameId);
                    if (status.isTarget) {
                        const badgeDiv = document.createElement('div');
                        if (status.isCleared) {
                            badgeDiv.style.cssText = 'font-size:10px; color:#fff8e1;';
                            badgeDiv.textContent = '★クリア済';
                        } else {
                            badgeDiv.style.cssText = 'font-size:10px; color:#ffeb3b; font-weight:bold; animation: flash 1s infinite;';
                            badgeDiv.textContent = '★ボーナス対象';
                        }
                        btn.appendChild(badgeDiv);
                    }
                }

                btn.addEventListener('click', () => RankingPoint.selectUser(u, amount));
                userListEl.appendChild(btn);
            });
        }
    }

    document.body.appendChild(overlay);
    window.RankingPoint = {
        onComplete: onComplete,
        selectUser: (name, pts) => {
            setActiveUser(name);
            addPoints(name, pts);
            if (typeof toggleStamp === 'function') toggleStamp(name, getTodayString(), true);

            // ★プレイログに保存（gameIdがある場合）
            if (gameId && typeof savePlayLog === 'function') {
                savePlayLog(name, gameId);
            }

            // 日替わりミッションボーナス判定（タイプC/Dでも獲得可能にする）
            let missionBonus = 0;
            if (gameId && typeof checkMissionStatus === 'function') {
                const status = checkMissionStatus(name, gameId);
                if (status.isTarget && !status.isCleared) {
                    missionBonus = BONUS_PT;
                    addPoints(name, missionBonus);
                    setDailyMissionCompleted(name, gameId);
                }
            }

            let parentBonus = 0;
            if (missionBonus === 0 && gameId && typeof checkAndAwardParentBonus === 'function') {
                parentBonus = checkAndAwardParentBonus(name, gameId);
            }

            document.getElementById('ranking-overlay').remove();
            let msg = `${name}さんに ${pts}ポイント！`;
            if (missionBonus > 0) {
                msg += `\n\n🎉 デイリーミッション達成！\n特別ボーナス +${missionBonus}ポイント！！`;
            }
            if (parentBonus > 0) {
                msg += `\n\n👪 おうちのかたおすすめコンテンツ！\n特別ボーナス +${parentBonus}ポイント！！`;
            }
            alert(msg);
            // ユーザー名を引数に渡してコールバックを呼ぶ
            if (typeof RankingPoint.onComplete === 'function') RankingPoint.onComplete(name);
        },
        registerNew: () => {
            const input = document.getElementById('new-point-username');
            const name = input ? input.value.trim() : '';
            if (!name) {
                if (input) input.focus();
                return;
            }
            setAutoGoalEnabled(name, true);
            ensureDefaultGoalsForUser(name);
            RankingPoint.selectUser(name, amount);
        }
    };
}

// --- ガチャ・コレクション管理 ---

const GACHA_ITEMS = [
    { id: 'hi-an', name: 'ヒー＆アン', img: 'images/characters/hi-an-192.webp', rarity: '★★★', description: 'エゾリスのヒーとハリネズミのアン。森でであっていっしょにくらしているよ。' },
    { id: 'hi-an-s', name: '水彩ヒー＆アン', img: 'images/characters/hi-an-suisai-192.webp', rarity: '★★★★★', description: 'ふんわりやさしい水彩タッチのヒーとアン。とってもレアだよ！' },
    { id: 'pippi', name: 'くまのピッピ', img: 'images/characters/pippi192.webp', rarity: '★★★', description: 'くまのピッピはやさしくて植物がだいすき。植物を育てたりしているんだ。' },
    { id: 'an', name: 'ハリネズミのアン', img: 'images/characters/an192.webp', rarity: '★★★★', description: 'ハリネズミのおんなのこアン。アンはヒーちゃんよりもおねえさん。ヒーのことがだいすきでヒーをまもっている。' },
    { id: 'hi', name: 'エゾリスのヒー', img: 'images/characters/hi-192.webp', rarity: '★★★★', description: 'エゾリスのおんなのこヒー。すこしこわがりなところがあるおちゃめさん。アンのことがだいすき。' },
    { id: 'yuri', name: 'キツネのユーリ', img: 'images/characters/yu-ri192.webp', rarity: '★★★★★', description: 'キツネのおんなのこユーリ。コウのおねえさん。めんどうみがいい。' },
    { id: 'kou', name: 'キツネのコウ', img: 'images/characters/kou192.webp', rarity: '★★★★★', description: 'キツネのおとこのこコウ。ユーリとはきょうだいでコウがおとうと。かっぱつでユーリといつもじゃれあっている。' },
    { id: 'calm', name: 'しらかばのハート', img: 'images/characters/heart256.webp', rarity: '★★★★★', description: 'しらかばの木のハート。みんながよろこぶえがおがだいすき。おだやかなもりをみまもっている。' }
];

// ユーザーの持っているコレクション（IDのリスト）を取得する
function getCollection(userName) {
    // COLLECTION_KEY は ranking.js の最初の方で定義されています
    // もし見つからない場合は 'papan_collection_v1' を使います
    const key = (typeof COLLECTION_KEY !== 'undefined') ? COLLECTION_KEY : 'papan_collection_v1';
    const allCollections = safeReadStorageJson(key, {});
    return allCollections[userName] || [];
}

// コレクションに追加する (初めてなら true を返す)
function addToCollection(userName, itemId) {
    const key = (typeof COLLECTION_KEY !== 'undefined') ? COLLECTION_KEY : 'papan_collection_v1';
    const allCollections = safeReadStorageJson(key, {});

    if (!allCollections[userName]) {
        allCollections[userName] = [];
    }

    // すでに持っているかチェック
    if (allCollections[userName].includes(itemId)) {
        return false; // すでに持っている
    }

    // 新しいアイテムを追加
    allCollections[userName].push(itemId);
    safeWriteStorageJson(key, allCollections);
    return true; // 新しくゲットした！
}
// ▲▲▲ ここまで ▲▲▲


// ============================================================
// ★★★ プレイログ管理（直近30日） ★★★
// ============================================================

/**
 * プレイログを保存する（直近30日分のみ保持）
 * @param {string} userName - ユーザー名
 * @param {string} gameId   - ゲームID
 */
function savePlayLog(userName, gameId) {
    if (!userName || !gameId) return;
    const all = safeReadStorageJson(PLAY_LOG_KEY, {});
    if (!Array.isArray(all[userName])) all[userName] = [];

    const today = getTodayString();
    all[userName].push({ date: today, gameId });

    // 30日前以降のログのみ保持（ローカル時刻基準）
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const cutoffStr = formatLocalDate(cutoff);
    all[userName] = all[userName].filter(e => e && e.date >= cutoffStr);

    safeWriteStorageJson(PLAY_LOG_KEY, all);
}

/**
 * ユーザーの直近30日プレイログを取得する
 * @param {string} userName
 * @returns {Array<{date:string, gameId:string}>}
 */
function getPlayLog(userName) {
    const all = safeReadStorageJson(PLAY_LOG_KEY, {});
    return Array.isArray(all[userName]) ? all[userName] : [];
}


// ============================================================
// ★★★ 保護者指定コンテンツ管理 ★★★
// ============================================================

const PARENT_BONUS_AMOUNT = 150; // 保護者指定コンテンツのボーナスポイント

/**
 * 保護者が選択したゲームIDリストを取得する（全員共通・最大2つ）
 * @returns {string[]} ゲームIDの配列
 */
function getParentPicks() {
    return safeReadStorageJson(PARENT_PICKS_KEY, []);
}

/**
 * 保護者が選択したゲームIDリストを保存する（全員共通）
 * @param {string[]} ids - ゲームIDの配列（最大2つ）
 */
function saveParentPicks(ids) {
    safeWriteStorageJson(PARENT_PICKS_KEY, ids.slice(0, 2));
}

/**
 * 保護者指定コンテンツのボーナスを付与する。
 * 当日すでに付与済みの場合はスキップ。
 * @param {string} userName
 * @param {string} gameId
 * @returns {number} 付与したポイント（0なら付与なし）
 */
function checkAndAwardParentBonus(userName, gameId) {
    const picks = getParentPicks();
    if (!picks.includes(gameId)) return 0; // 対象外

    const today = getTodayString();
    const bonusData = safeReadStorageJson(PARENT_BONUS_KEY, {});
    if (!bonusData[userName]) bonusData[userName] = {};

    // 当日すでに受取済みならスキップ
    if (bonusData[userName][gameId] === today) return 0;

    // ボーナス付与
    addPoints(userName, PARENT_BONUS_AMOUNT);
    bonusData[userName][gameId] = today;
    safeWriteStorageJson(PARENT_BONUS_KEY, bonusData);

    return PARENT_BONUS_AMOUNT;
}

/**
 * 保護者指定コンテンツの当日ボーナスを受け取り済みか判定する
 * @param {string} userName
 * @param {string} gameId
 * @returns {boolean}
 */
function isParentBonusCleared(userName, gameId) {
    if (!userName || !gameId) return false;
    const bonusData = safeReadStorageJson(PARENT_BONUS_KEY, {});
    return bonusData[userName]?.[gameId] === getTodayString();
}

/**
 * index.html 用：保護者指定コンテンツを日替わりボーナスと同じ行に追記する。
 * showDailyMissionWidget 呼び出し後に実行すること。
 * @param {string} elementId - 未使用（互換性のため残す）
 */
function showParentPicksWidget(elementId) {
    const picks = getParentPicks();

    // 既存の保護者ピックス追記があれば削除（重複防止）
    const existing = document.getElementById('parent-picks-inline');
    if (existing) existing.remove();

    if (picks.length === 0) return;

    // 日替わりボーナスの内側flex要素に追記する
    const innerFlex = document.getElementById('daily-mission-inner');
    if (innerFlex) {
        const wrap = document.createElement('span');
        wrap.id = 'parent-picks-inline';
        let html = `<span style="color:#ddd; margin:0 6px; font-size:12px;">|</span>`
            + `<span style="font-weight:bold; color:#6a1b9a; font-size:12px; margin-right:3px;">👪 おうちおすすめ(+${PARENT_BONUS_AMOUNT}):</span>`;

        picks.forEach(id => {
            const info = GAME_LIST[id];
            const name = info ? info.name : id;
            const url = info && info.url ? info.url : '#';
            html += `<a href="${url}" class="parent-pick-chip" data-game-id="${id}" data-game-name="${name}" style="display:inline-block; background:white; color:#7b1fa2; padding:2px 8px; margin-left:5px; border-radius:10px; font-size:12px; border:1px solid #ce93d8; white-space:nowrap; text-decoration:none; box-shadow:0 1px 2px rgba(0,0,0,0.1);">${name}</a>`;
        });
        wrap.innerHTML = html;
        innerFlex.appendChild(wrap);
        return;
    }

    // フォールバック：daily-mission-inner が見つからない場合はスタンドアロン表示
    const container = document.getElementById(elementId);
    if (!container) return;
    let htmlList = picks.map(id => {
        const info = GAME_LIST[id];
        const name = info ? info.name : id;
        const url = info && info.url ? info.url : '#';
        return `<a href="${url}" class="parent-pick-chip" data-game-id="${id}" data-game-name="${name}" style="display:inline-block; background:white; color:#7b1fa2; padding:2px 8px; margin-left:5px; border-radius:10px; font-size:12px; border:1px solid #ce93d8; white-space:nowrap; text-decoration:none; box-shadow:0 1px 2px rgba(0,0,0,0.1);">${name}</a>`;
    }).join('');
    container.innerHTML = `
        <style>.parent-pick-chip{transition:transform 0.2s ease,box-shadow 0.2s ease;}.parent-pick-chip:hover{transform:scale(1.05) translateY(-1px);box-shadow:0 3px 6px rgba(0,0,0,0.15) !important;}</style>
        <div style="background:#f3e5f5;padding:8px 5px;border-radius:8px;margin:5px auto;max-width:95%;overflow-x:auto;white-space:nowrap;-webkit-overflow-scrolling:touch;border:1px dashed #ce93d8;">
            <div style="display:inline-flex;align-items:center;">
                <span style="font-weight:bold;color:#6a1b9a;font-size:12px;margin-right:5px;">👪 おうちおすすめ(+${PARENT_BONUS_AMOUNT}):</span>
                ${htmlList}
            </div>
        </div>
    `;
}
