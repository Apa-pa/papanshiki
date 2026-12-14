// キャッシュの名前（更新時にバージョンを変えると新しいキャッシュが作られます）
var CACHE_NAME = 'papanshiki-v64';
var urlsToCache = [
  // === トップページ ===
  './',
  './index.html',
  './index2.html',
  './manifest.json',
  './header04.webp',

  // === アイコン・小画像 ===
  './202609favicon-32.png',
  './202609apple-touch-icon.png',
  './202609icon-192.png',
  './202609icon-512.png',
  './images/misc/player.webp',
  './images/misc/icon.webp',
  './images/characters/pippi192.webp',
  './images/characters/an192.webp',
  './images/characters/hi-192.webp',
  './images/characters/hi-an-192.webp',
  './images/characters/hi-an-suisai-192.webp',
  './images/characters/hi-kagaku-410.webp',
  './images/characters/hari-an.webp',
  './images/characters/hari-an-zannen.webp',
  './images/icons/kiroku_icon.webp',
  './images/icons/calender_icon.webp',
  './images/icons/gacha_icon.webp',
  './images/icons/bank_icon.webp',
  './images/icons/stock_icon.webp',
  './images/icons/myroom_icon.webp',
  './images/icons/donguri.webp',
  './images/icons/math_icon.webp',
  './images/icons/Language_icon.webp',
  './images/icons/labo_icon.webp',
  './images/icons/puzzle_icon.webp',
  './images/icons/art_icon.webp',
  './images/icons/money_icon.webp',
  './images/icons/science_icon.webp',
  './images/icons/sheep_icon.webp',

  // === 算数・数学系 ===
  './unit_runner.html',
  './math_strike.html',
  './math_molkky.html',
  './sansuu.html',
  './sansuu_bunsu.html',
  './math.html',
  './math2.html',
  './math100.html',
  './99.html',
  './kakezan_maze.html',
  './hissan.html',
  './flash.html',
  './flash_anzan.html',
  './count30.html',
  './make10.html',
  './triangle.html',
  './numbers.html',
  './search_count.html',

  // === 100マス計算 ===
  './100home.html',
  './100blue.html',
  './100green.html',
  './100orange.html',
  './100orangekai.html',
  './100pink.html',
  './100yellow.html',

  // === 国語系 ===
  './youji.html',
  './1gradekanji.html',
  './1nenkanji.html',
  './katakana.html',
  './bunsho.html',
  './kanji_dungeon_2grade.html',
  './kanji_card_battle.html',
  './crossword/index.html',
  './crossword/style.css',
  './crossword/stages.js',
  './crossword/app.js',


  // === 漢字・文法学習 ===
  './kanji_learn.html',
  './kanji/grade1.js',
  './kanji/grade2.js',
  './kanji/grade3.js',
  './kanji/grade4.js',
  './kanji/grade5.js',
  './kanji/grade6.js',
  './bunpo_learn.html',

  // === 分数学習・小数学習・割り算・割合 ===
  './bunsu_learn.html',
  './shousu_learn.html',
  './warizan_learn.html',
  './wariai_learn.html',

  // === 英語系 ===
  './alphabet.html',
  './alphabet_read.html',
  './english_talk1.html',
  './english_talk.html',
  './english_talk2.html',
  './english_talk3.html',
  './daily_english.html',
  './romaji_quiz.html',
  './print_romaji.html',

  // === 理科 ===
  './science.html',
  './science_lab.html',
  './human_model.html',
  './color_lab.html',
  './water.html',

  // === 音楽 ===
  './music_class.html',
  './pitch.html',
  './rhythm.html',
  './enogu_creator.html',
  './leaf_stamp_workshop.html',
  './programming_labo/index.html',
  './programming_labo/css/style.css',
  './programming_labo/js/assets.js',
  './programming_labo/js/commands.js',
  './programming_labo/js/state.js',
  './programming_labo/js/canvas.js',
  './programming_labo/js/main.js',
  './programming_labo/js/quiz_data.js',
  './programming_labo/js/quiz_mode.js',
  './images/characters/heart256.webp',
  './images/monsters/monster01.webp',

  // === ゲーム・エンタメ ===
  './detective.html',
  './volleyball.html',
  './attention_dual_task.html',
  './memory_route.html',
  './shopping_mission_brain.html',
  './dungeon.html',
  './rain.html',
  './rain_romaji.html',
  './rain_vowel.html',
  './kyorokyoro.html',
  './star_puzzle.html',
  './tsumitsumi.html',
  './burger_shop.html',
  './memory.html',
  './rail.html',
  './rail2.html',
  './gacha.html',
  './addiction.html',
  './logic_mine.html',
  './eigo_nakama.html',
  './fingers_chess.html',
  './passcode.html',
  './molkky.html',
  './dokidoki_obstacle.html',
  './calc_puzzle.html',
  './matchstick.html',
  './slide_puzzle.html',

  // === 生活・社会 ===
  './whattime.html',
  './calendar.html',
  './shopping.html',
  './interest.html',
  './stock.html',
  './about_stock.html',
  './bank.html',
  './eiyou_balance.html',

  // === プリント ===
  './print_alphabet.html',
  './print_kana.html',
  './print_kanji.html',

  // === その他ページ ===
  './programming.html',
  './record.html',
  './open_record.html',
  './dashboard.html',
  './help.html',
  './backup.html',
  './privacy.html',
  './room.html',
  './room_list.html',
  './room_shop.html',
  './avatar_shop.html',
  './jobs/diagnosis.html',
  './jobs/job_learn.html',
  './jobs/job_quiz.html',
  './communication/hub.html',
  './communication/presentation_learn.html',
  './communication/quest_stage1.html',
  './communication/quest_stage2.html',
  './communication/quest_stage3.html',
  './communication/quest_stage4.html',

  // === ブログ ===
  './blog/index.html',
  './blog/article001.html',
  './blog/article002.html',
  './blog/article003.html',
  './blog/article004.html',
  './blog/article005.html',
  './blog/article006.html',
  './blog/article007.html',
  './blog/article008.html',
  './blog/header_h200.webp',

  // === 裏ページ ===
  './ura/secret_home.html',
  './ura/sheep_stable.html',
  './ura/sheep_race.html',
  './ura/sheep_stable_race.html',
  './ura/chinchiro.html',
  './ura/highlow.html',
  './ura/sheep_national_race_result.html',
  './ura/sheep_sound.js',
  './ura/hitsuji_shomen.webp',
  './ura/hitsuji_walk.webp',
  './ura/hitsuji_run1.webp',
  './ura/hitsuji_run2.webp',
  './ura/hitsuji_eat.webp',

  // === パフォーマンスラボ ===
  './performance_labo/labo.html',
  './performance_labo/style.css',
  './performance_labo/main.js',
  './performance_labo/game1_starflash.js',
  './performance_labo/game2_ruler.js',
  './performance_labo/game3_stroop.js',
  './performance_labo/game4_animal_mot.js',
  './performance_labo/game5_timing.js',
  './performance_labo/result.js',
  './performance_labo/results.html',
  './performance_labo/labo2.html',
  './performance_labo/labo2_game1_quantity.js',
  './performance_labo/labo2_game2_speed.js',
  './performance_labo/labo2_game3_space.js',
  './performance_labo/labo2_game4_length.js',
  './performance_labo/labo2_game5_color.js',
  './performance_labo/result2.js',
  './performance_labo/main2.js',
  './performance_labo/results2.html',
  './performance_labo/labo3.html',
  './performance_labo/labo3_game1_flash.js',
  './performance_labo/labo3_game2_route.js',
  './performance_labo/labo3_game3_pairs.js',
  './performance_labo/labo3_game4_passcode.js',
  './performance_labo/labo3_game5_sound.js',
  './performance_labo/result3.js',
  './performance_labo/main3.js',
  './performance_labo/results3.html',
  './performance_labo/train.webp',

  // === がくしゅうラボ ===
  './learning_labo/labo.html',
  './learning_labo/style.css',
  './learning_labo/categories.js',
  './learning_labo/main.js',
  './learning_labo/tests/math_addition.js',
  './learning_labo/tests/math_subtraction.js',
  './learning_labo/tests/math_multiplication.js',
  './learning_labo/tests/math_division.js',
  './learning_labo/tests/math_clock.js',
  './learning_labo/tests/math_length.js',
  './learning_labo/tests/japanese_kana.js',
  './learning_labo/tests/japanese_words.js',
  './learning_labo/tests/japanese_kanji_grade1.js',
  './learning_labo/tests/japanese_kanji_grade2.js',
  './learning_labo/tests/english_alphabet.js',

  // === JS・CSS ===
  './ranking.js',
  './sound.js',
  './print-helper.js',
  './firebase-ranking.js',
  './css/human_model.css',
  './js/human_model.js',
  './jobs/jobs_data.js',
  './jobs/diagnosis.js',

  // === ミッションすごろく ===
  './sugoroku/sugoroku.html',
  './sugoroku/sugoroku.css',
  './sugoroku/sugoroku.js',
  './sugoroku/mission.js',
  './sugoroku/background.webp',
  './sugoroku/masu_ajisai.webp',
  './sugoroku/masu_fuki.webp',
  './sugoroku/masu_himawari.webp',
  './sugoroku/masu_kirikabu.webp',
  './sugoroku/masu_sakura.webp',


  // === 音声ファイル ===
  './se/A4.mp3',
  './se/B4.mp3',
  './se/C4.mp3',
  './se/D4.mp3',
  './se/E4.mp3',
  './se/F4.mp3',
  './se/G4.mp3',
  './se/attack.mp3',
  './se/clear.mp3',
  './se/damage.mp3',

  // === バーガーショップSVG ===
  './images/burger/bug_lettuce.svg',
  './images/burger/burger_bun_bottom.svg',
  './images/burger/burger_bun_top.svg',
  './images/burger/burger_cheese.svg',
  './images/burger/burger_lettuce.svg',
  './images/burger/burger_meat_cooked.svg',
  './images/burger/burger_meat_raw.svg',
  './images/burger/burger_tomato.svg',
  './images/burger/burger_trash.svg',
  './images/burger/burnt_bun.svg',
  './images/burger/robot_arm.svg',

  // === 臓器画像（人体模型用） ===
  './images/organ/body.webp',
  './images/organ/daicho.webp',
  './images/organ/hai.webp',
  './images/organ/i.webp',
  './images/organ/jinzo.webp',
  './images/organ/kanzo.webp',
  './images/organ/shinzo.webp',
  './images/organ/shocho.webp',
  './images/organ/suizo.webp'
];

// インストール処理
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(urlsToCache);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

// 新しいService Workerをすぐ有効化し、古い世代のキャッシュを削除する
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (cacheNames) {
        return Promise.all(
          cacheNames
            .filter(function (cacheName) {
              return cacheName.startsWith('papanshiki-') && cacheName !== CACHE_NAME;
            })
            .map(function (cacheName) { return caches.delete(cacheName); })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

// ★ここが変更点：通信時の処理（ネットワーク優先）
self.addEventListener('fetch', function (event) {
  // 重要: chrome-extension:// や file:// など、http(s)以外のリクエストは
  // Service Workerで扱わず、ブラウザの標準挙動に任せる
  if (!event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(
    // まずネットワーク(最新)を取りに行く
    fetch(event.request)
      .then(function (response) {
        // 成功したらキャッシュにも保存して、その最新データを返す
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        // ここに来るのは http(s) の success レスポンスのみ
        var responseToCache = response.clone();
        caches.open(CACHE_NAME)
          .then(function (cache) {
            cache.put(event.request, responseToCache);
          });

        return response;
      })
      .catch(function () {
        // ネットワークが繋がらない時だけ、保存したキャッシュを使う
        return caches.match(event.request);
      })
  );
});
