// 自動生成ファイル（scripts/build-single.mjs）。直接編集しないでください。
const STATIC_FILES = {"/":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<title>算数バトル オンライン</title>\n<meta name=\"description\" content=\"小学1〜6年生の算数を解いてモンスターを育て、最後に決戦する対戦ゲーム。CPU対戦・2人対戦・オンライン対戦対応。\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <h1>算数バトル <span class=\"online-tag\">オンライン</span></h1>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <!-- モード選択 -->\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\">小1〜小6の問題を解いてモンスターを育てよう。<br>速く正解するほど強くなり、最後はモンスター決戦！</p>\n    <div class=\"mode-toggle\" role=\"group\" aria-label=\"試合の長さ\">\n      <button id=\"modeNormalBtn\" type=\"button\" class=\"mode-btn\">通常<br><span>全30問</span></button>\n      <button id=\"modeShortBtn\" type=\"button\" class=\"mode-btn\">ショート<br><span>全12問・軽く遊ぶ</span></button>\n    </div>\n\n    <div class=\"card\">\n      <h2>オンライン対戦</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"onlineName\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">部屋を作ると招待リンクが出ます。相手に送って、同じ部屋で対戦できます。</p>\n    </div>\n\n    <div class=\"card\">\n      <h2>CPU対戦</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"cpuName\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <label class=\"field\">CPUの強さ\n        <select id=\"cpuLevel\">\n          <option value=\"easy\">やさしい</option>\n          <option value=\"normal\" selected>ふつう</option>\n          <option value=\"hard\">つよい</option>\n        </select>\n      </label>\n      <button id=\"cpuStartBtn\" class=\"primary-btn\" type=\"button\">CPUと対戦する</button>\n    </div>\n\n    <div class=\"card\">\n      <h2>同じ画面で2人対戦</h2>\n      <label class=\"field\">1Pの名前\n        <input id=\"localName1\" type=\"text\" maxlength=\"12\" placeholder=\"1P\" autocomplete=\"off\">\n      </label>\n      <label class=\"field\">2Pの名前\n        <input id=\"localName2\" type=\"text\" maxlength=\"12\" placeholder=\"2P\" autocomplete=\"off\">\n      </label>\n      <button id=\"localStartBtn\" class=\"primary-btn\" type=\"button\">2人で対戦する</button>\n    </div>\n\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>通常は小1〜小6、各5問・全30問（制限時間 小1〜3が30秒、小4〜6が45秒）。ショートは各2問・全12問（20秒／30秒）で、すぐ決戦へ進みます。</li>\n        <li>正解するとポイントが入ります。速いほど多く、学年が上がるほど倍率アップ（×1〜×6）。</li>\n        <li>3問連続正解で必殺技を1つ獲得。学年が上がるごとにモンスターが進化します。</li>\n        <li>全問のあとはモンスター決戦。育てた分だけHPと攻撃力が上がります。</li>\n      </ul>\n    </div>\n  </section>\n\n  <!-- オンラインロビー -->\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">試合を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <!-- ゲーム画面（共通） -->\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"gradeLabel\" class=\"grade-label\">小1</span>\n      <span id=\"questionLabel\" class=\"question-label\">1/5問</span>\n      <span id=\"multiplierLabel\" class=\"multiplier-label\">配点×1</span>\n      <span id=\"timerLabel\" class=\"timer-label\">30秒</span>\n    </div>\n    <div class=\"timer-bar\"><div id=\"timerFill\"></div></div>\n\n    <div class=\"blackboard\">\n      <p id=\"questionText\" class=\"question-text\">問題</p>\n      <p id=\"resultText\" class=\"result-text\" aria-live=\"polite\"></p>\n    </div>\n\n    <div id=\"playersRow\" class=\"players-row\"></div>\n\n    <div id=\"answerArea\" class=\"answer-area\"></div>\n\n    <div class=\"log-box\">\n      <h3>対戦ログ</h3>\n      <ul id=\"gameLog\" class=\"game-log\"></ul>\n    </div>\n  </section>\n\n  <!-- 進化 -->\n  <section id=\"screen-evolution\" class=\"screen hidden\">\n    <div class=\"card center\">\n      <h2 id=\"evolutionTitle\">進化フェーズ</h2>\n      <p id=\"evolutionText\" class=\"status\"></p>\n      <div id=\"evolutionMonsters\" class=\"players-row\"></div>\n    </div>\n  </section>\n\n  <!-- 決戦 -->\n  <section id=\"screen-battle\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2 class=\"center\">モンスター決戦</h2>\n      <div id=\"battleArena\" class=\"battle-arena\"></div>\n      <ul id=\"battleLog\" class=\"battle-log\"></ul>\n      <p id=\"battleResult\" class=\"battle-result\" aria-live=\"polite\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn hidden\" type=\"button\">もう一度対戦する</button>\n      <p id=\"rematchStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"battleHomeBtn\" class=\"ghost-btn\" type=\"button\">トップへ戻る</button>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n\n<footer class=\"footer\">\n  <p>名前以外の個人情報は扱いません。チャット機能はありません。</p>\n</footer>\n\n<script type=\"module\" src=\"/app.js\"></script>\n</body>\n</html>\n"],"/index.html":["text/html; charset=utf-8","<!DOCTYPE html>\n<html lang=\"ja\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<title>算数バトル オンライン</title>\n<meta name=\"description\" content=\"小学1〜6年生の算数を解いてモンスターを育て、最後に決戦する対戦ゲーム。CPU対戦・2人対戦・オンライン対戦対応。\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link href=\"https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"/styles.css\">\n</head>\n<body>\n<header class=\"topbar\">\n  <h1>算数バトル <span class=\"online-tag\">オンライン</span></h1>\n  <button id=\"homeBtn\" class=\"ghost-btn\" type=\"button\">トップへ</button>\n</header>\n\n<main id=\"app\">\n  <!-- モード選択 -->\n  <section id=\"screen-home\" class=\"screen\">\n    <p class=\"lead\">小1〜小6の問題を解いてモンスターを育てよう。<br>速く正解するほど強くなり、最後はモンスター決戦！</p>\n    <div class=\"mode-toggle\" role=\"group\" aria-label=\"試合の長さ\">\n      <button id=\"modeNormalBtn\" type=\"button\" class=\"mode-btn\">通常<br><span>全30問</span></button>\n      <button id=\"modeShortBtn\" type=\"button\" class=\"mode-btn\">ショート<br><span>全12問・軽く遊ぶ</span></button>\n    </div>\n\n    <div class=\"card\">\n      <h2>オンライン対戦</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"onlineName\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <button id=\"createRoomBtn\" class=\"primary-btn\" type=\"button\">部屋を作る</button>\n      <div class=\"join-row\">\n        <input id=\"joinCode\" type=\"text\" maxlength=\"6\" placeholder=\"部屋コード\" autocomplete=\"off\" autocapitalize=\"characters\">\n        <button id=\"joinRoomBtn\" class=\"secondary-btn\" type=\"button\">部屋に入る</button>\n      </div>\n      <p class=\"hint\">部屋を作ると招待リンクが出ます。相手に送って、同じ部屋で対戦できます。</p>\n    </div>\n\n    <div class=\"card\">\n      <h2>CPU対戦</h2>\n      <label class=\"field\">あなたの名前\n        <input id=\"cpuName\" type=\"text\" maxlength=\"12\" placeholder=\"なまえ（12文字まで）\" autocomplete=\"off\">\n      </label>\n      <label class=\"field\">CPUの強さ\n        <select id=\"cpuLevel\">\n          <option value=\"easy\">やさしい</option>\n          <option value=\"normal\" selected>ふつう</option>\n          <option value=\"hard\">つよい</option>\n        </select>\n      </label>\n      <button id=\"cpuStartBtn\" class=\"primary-btn\" type=\"button\">CPUと対戦する</button>\n    </div>\n\n    <div class=\"card\">\n      <h2>同じ画面で2人対戦</h2>\n      <label class=\"field\">1Pの名前\n        <input id=\"localName1\" type=\"text\" maxlength=\"12\" placeholder=\"1P\" autocomplete=\"off\">\n      </label>\n      <label class=\"field\">2Pの名前\n        <input id=\"localName2\" type=\"text\" maxlength=\"12\" placeholder=\"2P\" autocomplete=\"off\">\n      </label>\n      <button id=\"localStartBtn\" class=\"primary-btn\" type=\"button\">2人で対戦する</button>\n    </div>\n\n    <div class=\"card rules\">\n      <h2>ルール</h2>\n      <ul>\n        <li>通常は小1〜小6、各5問・全30問（制限時間 小1〜3が30秒、小4〜6が45秒）。ショートは各2問・全12問（20秒／30秒）で、すぐ決戦へ進みます。</li>\n        <li>正解するとポイントが入ります。速いほど多く、学年が上がるほど倍率アップ（×1〜×6）。</li>\n        <li>3問連続正解で必殺技を1つ獲得。学年が上がるごとにモンスターが進化します。</li>\n        <li>全問のあとはモンスター決戦。育てた分だけHPと攻撃力が上がります。</li>\n      </ul>\n    </div>\n  </section>\n\n  <!-- オンラインロビー -->\n  <section id=\"screen-lobby\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2>対戦部屋</h2>\n      <p class=\"room-code-label\">部屋コード</p>\n      <p id=\"roomCode\" class=\"room-code\">------</p>\n      <label class=\"field\">招待リンク\n        <input id=\"inviteLink\" type=\"text\" readonly>\n      </label>\n      <button id=\"copyLinkBtn\" class=\"secondary-btn\" type=\"button\">招待リンクをコピー</button>\n      <p id=\"copyMsg\" class=\"hint\" aria-live=\"polite\"></p>\n      <div id=\"lobbyPlayers\" class=\"lobby-players\"></div>\n      <p id=\"lobbyStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"readyBtn\" class=\"primary-btn\" type=\"button\">じゅんびOK</button>\n      <button id=\"startBtn\" class=\"primary-btn hidden\" type=\"button\">試合を開始する</button>\n      <button id=\"leaveBtn\" class=\"ghost-btn\" type=\"button\">部屋を出る</button>\n    </div>\n  </section>\n\n  <!-- ゲーム画面（共通） -->\n  <section id=\"screen-game\" class=\"screen hidden\">\n    <div class=\"game-head\">\n      <span id=\"gradeLabel\" class=\"grade-label\">小1</span>\n      <span id=\"questionLabel\" class=\"question-label\">1/5問</span>\n      <span id=\"multiplierLabel\" class=\"multiplier-label\">配点×1</span>\n      <span id=\"timerLabel\" class=\"timer-label\">30秒</span>\n    </div>\n    <div class=\"timer-bar\"><div id=\"timerFill\"></div></div>\n\n    <div class=\"blackboard\">\n      <p id=\"questionText\" class=\"question-text\">問題</p>\n      <p id=\"resultText\" class=\"result-text\" aria-live=\"polite\"></p>\n    </div>\n\n    <div id=\"playersRow\" class=\"players-row\"></div>\n\n    <div id=\"answerArea\" class=\"answer-area\"></div>\n\n    <div class=\"log-box\">\n      <h3>対戦ログ</h3>\n      <ul id=\"gameLog\" class=\"game-log\"></ul>\n    </div>\n  </section>\n\n  <!-- 進化 -->\n  <section id=\"screen-evolution\" class=\"screen hidden\">\n    <div class=\"card center\">\n      <h2 id=\"evolutionTitle\">進化フェーズ</h2>\n      <p id=\"evolutionText\" class=\"status\"></p>\n      <div id=\"evolutionMonsters\" class=\"players-row\"></div>\n    </div>\n  </section>\n\n  <!-- 決戦 -->\n  <section id=\"screen-battle\" class=\"screen hidden\">\n    <div class=\"card\">\n      <h2 class=\"center\">モンスター決戦</h2>\n      <div id=\"battleArena\" class=\"battle-arena\"></div>\n      <ul id=\"battleLog\" class=\"battle-log\"></ul>\n      <p id=\"battleResult\" class=\"battle-result\" aria-live=\"polite\"></p>\n      <button id=\"rematchBtn\" class=\"primary-btn hidden\" type=\"button\">もう一度対戦する</button>\n      <p id=\"rematchStatus\" class=\"status\" aria-live=\"polite\"></p>\n      <button id=\"battleHomeBtn\" class=\"ghost-btn\" type=\"button\">トップへ戻る</button>\n    </div>\n  </section>\n\n  <p id=\"errorMsg\" class=\"error-msg hidden\" role=\"alert\"></p>\n</main>\n\n<footer class=\"footer\">\n  <p>名前以外の個人情報は扱いません。チャット機能はありません。</p>\n</footer>\n\n<script type=\"module\" src=\"/app.js\"></script>\n</body>\n</html>\n"],"/styles.css":["text/css; charset=utf-8","* { box-sizing: border-box; }\nhtml, body { margin: 0; padding: 0; }\nbody {\n  font-family: \"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", \"Noto Sans JP\", sans-serif;\n  background: #f4f1e8;\n  color: #22252a;\n  line-height: 1.6;\n  overflow-x: hidden;\n}\n.topbar {\n  display: flex; align-items: center; justify-content: space-between;\n  padding: 10px 16px; background: #23402f; color: #fff;\n}\n.topbar h1 { font-size: 20px; margin: 0; letter-spacing: 0.04em; }\n.online-tag {\n  background: #e4572e; color: #fff; font-size: 12px; border-radius: 999px;\n  padding: 2px 10px; vertical-align: middle;\n}\nmain { max-width: 760px; margin: 0 auto; padding: 16px 12px 32px; }\n.hidden { display: none !important; }\n.lead { font-size: 17px; font-weight: 700; text-align: center; margin: 8px 0 14px; }\n.mode-toggle { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px; }\n.mode-btn {\n  padding: 10px; font-size: 17px; font-weight: 800; border-radius: 12px; cursor: pointer;\n  border: 2px solid #b9b29c; background: #fff; color: #6b675a; line-height: 1.35;\n}\n.mode-btn span { font-size: 12px; font-weight: 700; }\n.mode-btn.selected { border-color: #e4572e; background: #fff3ec; color: #23402f; }\n.card {\n  background: #fff; border: 2px solid #d8d2c2; border-radius: 16px;\n  padding: 18px 16px; margin-bottom: 16px;\n}\n.card h2 { margin: 0 0 12px; font-size: 19px; }\n.card.center { text-align: center; }\n.field { display: block; font-size: 14px; font-weight: 700; margin-bottom: 12px; }\n.field input, .field select, .join-row input {\n  display: block; width: 100%; margin-top: 6px; padding: 12px;\n  font-size: 17px; border: 2px solid #b9b29c; border-radius: 10px; background: #fffdf6;\n}\n.join-row { display: flex; gap: 8px; margin-top: 12px; }\n.join-row input { flex: 1; margin-top: 0; text-transform: uppercase; letter-spacing: 0.2em; text-align: center; }\n.primary-btn, .secondary-btn, .ghost-btn {\n  display: block; width: 100%; padding: 14px; margin-top: 10px;\n  font-size: 17px; font-weight: 800; border-radius: 12px; cursor: pointer;\n  border: 2px solid transparent;\n}\n.primary-btn { background: #e4572e; color: #fff; }\n.primary-btn:disabled { background: #c9c2ae; cursor: not-allowed; }\n.secondary-btn { background: #fff; color: #23402f; border-color: #23402f; width: auto; padding: 12px 18px; margin-top: 0; }\n.join-row .secondary-btn { white-space: nowrap; }\n.ghost-btn { background: transparent; color: inherit; border-color: #b9b29c; font-size: 15px; padding: 10px; }\n.topbar .ghost-btn { width: auto; margin: 0; color: #fff; border-color: rgba(255,255,255,0.5); }\n.hint { font-size: 13px; color: #6b675a; margin: 10px 0 0; }\n.status { font-size: 16px; font-weight: 700; text-align: center; min-height: 1.6em; }\n.rules ul { margin: 0; padding-left: 20px; font-size: 15px; }\n.room-code-label { text-align: center; margin: 0; font-size: 13px; color: #6b675a; }\n.room-code {\n  text-align: center; font-size: 40px; font-weight: 900; letter-spacing: 0.25em;\n  margin: 2px 0 14px; color: #23402f;\n}\n.lobby-players { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0 6px; }\n.lobby-player {\n  border: 2px solid #d8d2c2; border-radius: 12px; padding: 12px; text-align: center;\n  background: #fffdf6; min-height: 92px;\n}\n.lobby-player .pname { font-size: 18px; font-weight: 800; word-break: break-all; }\n.lobby-player .pstate { font-size: 14px; color: #6b675a; }\n.lobby-player.ready { border-color: #2e933c; background: #eef8ee; }\n.lobby-player.empty { color: #a49d88; display: flex; align-items: center; justify-content: center; }\n.error-msg {\n  background: #fdecea; border: 2px solid #d9534f; color: #8c2b28;\n  border-radius: 12px; padding: 12px 14px; font-weight: 700;\n}\n.game-head {\n  display: flex; flex-wrap: wrap; gap: 8px; align-items: center;\n  font-weight: 800; font-size: 16px; margin-bottom: 8px;\n}\n.grade-label { background: #23402f; color: #fff; border-radius: 8px; padding: 3px 12px; }\n.multiplier-label { color: #e4572e; }\n.timer-label { margin-left: auto; font-size: 20px; }\n.timer-label.urgent { color: #d9534f; }\n.timer-bar { height: 12px; background: #e3ddcc; border-radius: 999px; overflow: hidden; margin-bottom: 12px; }\n#timerFill { height: 100%; width: 100%; background: #2e933c; transition: width 0.2s linear; }\n#timerFill.urgent { background: #d9534f; }\n.blackboard {\n  background: #23402f; color: #fff; border: 6px solid #8a6d4b; border-radius: 14px;\n  padding: 22px 16px; text-align: center; margin-bottom: 14px; min-height: 128px;\n}\n.question-text { font-size: clamp(22px, 6vw, 34px); font-weight: 800; margin: 0; line-height: 1.45; word-break: break-word; }\n.result-text { font-size: 18px; font-weight: 800; margin: 10px 0 0; color: #ffd166; min-height: 1.5em; }\n.players-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px; }\n.player-panel {\n  background: #fff; border: 2px solid #d8d2c2; border-radius: 14px;\n  padding: 10px; text-align: center; min-width: 0;\n}\n.player-panel.me { border-color: #e4572e; }\n.player-panel .pname { font-weight: 800; font-size: 16px; word-break: break-all; }\n.player-panel .pscore { font-size: 22px; font-weight: 900; color: #23402f; }\n.player-panel .pmeta { font-size: 13px; color: #6b675a; min-height: 1.5em; }\n.monster { display: flex; justify-content: center; padding: 4px 0; }\n.monster svg { width: min(120px, 34vw); height: auto; }\n.answer-area { margin-bottom: 14px; }\n.answer-boxes { display: grid; grid-template-columns: 1fr; gap: 12px; }\n.answer-boxes.dual { grid-template-columns: 1fr 1fr; }\n.answer-box {\n  background: #fff; border: 2px solid #d8d2c2; border-radius: 14px; padding: 12px;\n}\n.answer-box .who { font-weight: 800; font-size: 15px; margin-bottom: 8px; word-break: break-all; }\n.answer-display {\n  font-size: 30px; font-weight: 900; text-align: center; min-height: 52px;\n  border: 2px dashed #b9b29c; border-radius: 10px; padding: 4px; margin-bottom: 10px;\n  background: #fffdf6; word-break: break-all;\n}\n.answer-display.done { border-style: solid; border-color: #2e933c; color: #2e933c; }\n.keypad { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.keypad button {\n  font-size: 22px; font-weight: 800; padding: 14px 0; border-radius: 10px;\n  border: 2px solid #d8d2c2; background: #fff; cursor: pointer;\n}\n.keypad button:active { background: #f0ead8; }\n.keypad button.decide { background: #e4572e; color: #fff; border-color: #e4572e; font-size: 18px; }\n.keypad button:disabled { opacity: 0.45; cursor: not-allowed; }\n.log-box { background: #fff; border: 2px solid #d8d2c2; border-radius: 14px; padding: 12px 16px; }\n.log-box h3 { margin: 0 0 8px; font-size: 15px; }\n.game-log, .battle-log { margin: 0; padding-left: 20px; font-size: 14px; max-height: 180px; overflow-y: auto; }\n.battle-arena { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px; }\n.fighter { text-align: center; border: 2px solid #d8d2c2; border-radius: 14px; padding: 12px 8px; background: #fffdf6; min-width: 0; }\n.fighter .fname { font-weight: 800; word-break: break-all; }\n.hp-bar { height: 16px; background: #e3ddcc; border-radius: 999px; overflow: hidden; margin: 8px 0 4px; }\n.hp-fill { height: 100%; background: #2e933c; transition: width 0.6s ease; }\n.hp-fill.low { background: #d9534f; }\n.hp-text { font-size: 14px; font-weight: 700; }\n.fighter.hit { animation: shake 0.45s ease; }\n@keyframes shake {\n  0%, 100% { transform: translateX(0); }\n  25% { transform: translateX(-6px); }\n  75% { transform: translateX(6px); }\n}\n.battle-result { text-align: center; font-size: 26px; font-weight: 900; color: #e4572e; min-height: 1.5em; }\n.center { text-align: center; }\n.footer { text-align: center; font-size: 13px; color: #6b675a; padding: 0 12px 24px; }\n@media (max-width: 520px) {\n  .answer-boxes.dual { grid-template-columns: 1fr; }\n  .keypad button { padding: 12px 0; }\n}\n\n/* スマホ：スクロールせず全キーパッドを操作できるレイアウト */\n@media (max-width: 600px) {\n  .topbar { padding: 6px 12px; }\n  .topbar h1 { font-size: 17px; }\n  .topbar .ghost-btn { padding: 6px 10px; font-size: 13px; }\n  main { padding: 8px 10px 12px; }\n  .footer { display: none; }\n  .game-head { font-size: 14px; gap: 6px; margin-bottom: 4px; }\n  .timer-label { font-size: 17px; }\n  .timer-bar { height: 8px; margin-bottom: 6px; }\n  .blackboard { min-height: 0; padding: 10px 12px; margin-bottom: 6px; border-width: 4px; }\n  .question-text { font-size: clamp(20px, 6vw, 28px); line-height: 1.3; }\n  .result-text { font-size: 15px; margin-top: 2px; min-height: 0; }\n  .result-text:empty { display: none; }\n  .players-row { gap: 6px; margin-bottom: 6px; }\n  .player-panel { padding: 4px 6px; border-radius: 10px; }\n  .player-panel .pname { font-size: 13px; line-height: 1.3; }\n  .player-panel .pscore { font-size: 16px; line-height: 1.3; }\n  .player-panel .pmeta { font-size: 11px; min-height: 0; line-height: 1.3; }\n  .monster { padding: 0; }\n  .monster svg { width: 52px; }\n  .answer-area { margin-bottom: 0; }\n  .answer-box { padding: 8px; border-radius: 10px; }\n  .answer-box .who { font-size: 12px; margin-bottom: 4px; }\n  .answer-display { font-size: 24px; min-height: 38px; margin-bottom: 6px; padding: 2px; }\n  .keypad { gap: 6px; }\n  .keypad button { padding: 9px 0; font-size: 20px; }\n  .keypad button.decide { font-size: 16px; }\n  .answer-boxes.dual { grid-template-columns: 1fr 1fr; gap: 6px; }\n  .answer-boxes.dual .keypad button { padding: 7px 0; font-size: 16px; }\n  .answer-boxes.dual .answer-display { font-size: 18px; min-height: 32px; }\n  .log-box { display: none; }\n  .battle-arena .monster svg { width: 76px; }\n}\n\n/* ===== ブルアカ風：青空・透明感・ガラスUI ===== */\nbody {\n  background:\n    radial-gradient(ellipse 60% 34% at 12% 6%, rgba(255,255,255,.95), rgba(255,255,255,0) 70%),\n    radial-gradient(ellipse 52% 30% at 88% 14%, rgba(255,255,255,.9), rgba(255,255,255,0) 70%),\n    radial-gradient(ellipse 70% 40% at 50% 108%, rgba(147,216,255,.55), rgba(147,216,255,0) 70%),\n    linear-gradient(180deg, #7ec8f7 0%, #bfe6fb 34%, #e8f7ff 68%, #fdfefe 100%);\n  background-attachment: fixed;\n  color: #1d3a52;\n}\n.topbar {\n  background: linear-gradient(90deg, rgba(255,255,255,.82), rgba(214,241,255,.72));\n  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);\n  color: #144a73; border-bottom: 2px solid rgba(255,255,255,.9);\n  box-shadow: 0 4px 18px rgba(46,130,190,.18);\n  position: relative; overflow: hidden;\n}\n.topbar::after {\n  content: \"\"; position: absolute; right: -30px; top: -40px; width: 150px; height: 150px;\n  border: 10px solid rgba(84,183,245,.35); border-radius: 50%;\n}\n.topbar h1 { letter-spacing: .06em; }\n.online-tag { background: linear-gradient(90deg,#2ea6f2,#54d0f7); box-shadow: 0 2px 8px rgba(46,166,242,.45); }\n.topbar .ghost-btn { color: #144a73; border-color: rgba(46,140,200,.45); background: rgba(255,255,255,.6); position: relative; z-index: 1; }\n.lead { color: #144a73; text-shadow: 0 1px 0 rgba(255,255,255,.8); }\n.card, .player-panel, .answer-box, .log-box, .lobby-player, .fighter {\n  background: linear-gradient(160deg, rgba(255,255,255,.88), rgba(226,244,255,.72));\n  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);\n  border: 1.5px solid rgba(255,255,255,.95);\n  box-shadow: 0 8px 24px rgba(46,130,190,.16), inset 0 1px 0 #fff;\n  border-radius: 18px;\n}\n.card h2 { color: #144a73; border-left: 6px solid #2ea6f2; padding-left: 10px; }\n.mode-btn {\n  background: rgba(255,255,255,.65); border-color: rgba(120,190,235,.7); color: #4a7ca3;\n  backdrop-filter: blur(6px);\n}\n.mode-btn.selected {\n  border-color: #2ea6f2; color: #0f4d7a;\n  background: linear-gradient(160deg, rgba(255,255,255,.95), rgba(190,231,255,.85));\n  box-shadow: 0 6px 16px rgba(46,166,242,.35);\n}\n.field input, .field select, .join-row input {\n  background: rgba(255,255,255,.85); border-color: rgba(120,190,235,.8); color: #1d3a52;\n}\n.primary-btn {\n  background: linear-gradient(90deg, #1f9bf0, #4fc9f7);\n  box-shadow: 0 6px 16px rgba(31,155,240,.4), inset 0 1px 0 rgba(255,255,255,.6);\n  border-radius: 14px;\n}\n.primary-btn:active { transform: translateY(1px); }\n.secondary-btn { background: rgba(255,255,255,.8); color: #0f4d7a; border-color: #54b7f5; }\n.ghost-btn { border-color: rgba(120,190,235,.8); color: #2a6ea3; background: rgba(255,255,255,.45); }\n.hint, .room-code-label, .footer { color: #4a7ca3; }\n.room-code { color: #0f4d7a; }\n.lobby-player.ready { border-color: #39c2a5; background: linear-gradient(160deg, rgba(255,255,255,.92), rgba(204,246,236,.8)); }\n.grade-label { background: linear-gradient(90deg,#1f9bf0,#4fc9f7); }\n.multiplier-label { color: #f2762e; }\n.timer-bar { background: rgba(255,255,255,.65); }\n#timerFill { background: linear-gradient(90deg,#2ea6f2,#54e0c8); }\n.blackboard {\n  background: linear-gradient(160deg, rgba(18,74,115,.92), rgba(24,110,160,.88));\n  border-color: rgba(255,255,255,.9);\n  box-shadow: 0 10px 26px rgba(20,90,140,.35), inset 0 1px 0 rgba(255,255,255,.35);\n  border-radius: 18px;\n}\n.result-text { color: #ffe08a; }\n.player-panel.me { border-color: #2ea6f2; box-shadow: 0 8px 24px rgba(46,166,242,.35); }\n.player-panel .pscore { color: #0f4d7a; }\n.answer-display { background: rgba(255,255,255,.9); border-color: rgba(84,183,245,.8); color: #144a73; }\n.answer-display.done { border-color: #39c2a5; color: #159a7d; }\n.keypad button {\n  background: linear-gradient(180deg, rgba(255,255,255,.96), rgba(222,243,255,.9));\n  border-color: rgba(140,205,245,.9); color: #144a73;\n  box-shadow: 0 3px 8px rgba(46,130,190,.15);\n}\n.keypad button:active { background: #cdeeff; }\n.keypad button.decide {\n  background: linear-gradient(90deg,#1f9bf0,#4fc9f7); border-color: #1f9bf0; color: #fff;\n  box-shadow: 0 6px 14px rgba(31,155,240,.4);\n}\n.hp-bar { background: rgba(190,225,245,.8); }\n.hp-fill { background: linear-gradient(90deg,#2ea6f2,#54e0c8); }\n.battle-result { color: #f2762e; }\n.topbar { gap: 6px; }\n.topbar h1 { flex: 1; white-space: nowrap; }\n@media (max-width: 600px) {\n  .topbar h1 { font-size: 15px; }\n  .online-tag { font-size: 10px; padding: 1px 7px; }\n}\n\n/* ===== ブルアカ風 v2：背景イラスト＋斜めパネル＋丸ゴシック ===== */\nbody {\n  font-family: \"M PLUS Rounded 1c\", \"Hiragino Maru Gothic ProN\", \"Hiragino Sans\", sans-serif;\n  background:\n    linear-gradient(180deg, rgba(255,255,255,.18), rgba(190,230,255,.28) 55%, rgba(255,255,255,.35)),\n    url(\"/bg.webp\") center top / cover no-repeat fixed;\n  color: #23445e;\n}\n.topbar {\n  background: linear-gradient(90deg, rgba(255,255,255,.92), rgba(230,246,255,.78));\n  border-bottom: none; box-shadow: 0 2px 14px rgba(30,110,170,.22);\n}\n.topbar h1 { color: #173f5f; font-weight: 800; }\n.lead {\n  color: #173f5f; font-weight: 800; font-size: 18px;\n  text-shadow: 0 2px 0 rgba(255,255,255,.9), 0 0 18px rgba(255,255,255,.8);\n}\n.card, .player-panel, .answer-box, .log-box, .fighter, .lobby-player {\n  background: linear-gradient(165deg, rgba(255,255,255,.94) 0%, rgba(226,244,255,.82) 100%);\n  border: none; border-radius: 6px;\n  clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%);\n  box-shadow: none;\n  filter: drop-shadow(0 8px 16px rgba(25,100,160,.28));\n}\n.card h2 {\n  color: #1b5b8a; font-size: 24px; font-weight: 800; border-left: none; padding-left: 0;\n  letter-spacing: .04em;\n}\n.card h2::after {\n  content: \"\"; display: block; width: 64px; height: 5px; margin-top: 2px;\n  background: linear-gradient(90deg,#00a8e8,#5fd4f7);\n  clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%);\n}\n.mode-btn {\n  border: none; border-radius: 6px; font-family: inherit;\n  clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);\n  background: rgba(255,255,255,.78); color: #5b84a3;\n  filter: drop-shadow(0 5px 10px rgba(25,100,160,.25));\n}\n.mode-btn.selected {\n  background: linear-gradient(120deg, #ffffff, #cdefff); color: #0d5c96;\n  box-shadow: inset 0 -5px 0 #00a8e8;\n}\n.field { color: #2b5a7d; }\n.field input, .field select, .join-row input {\n  border: 2px solid rgba(120,200,245,.9); border-radius: 8px; font-family: inherit;\n  background: rgba(255,255,255,.92);\n}\n.primary-btn, .secondary-btn, .ghost-btn {\n  font-family: inherit; border: none; border-radius: 6px;\n  clip-path: polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%);\n}\n.primary-btn {\n  background: linear-gradient(100deg, #0098e0, #35c4f5);\n  box-shadow: inset 0 -4px 0 rgba(0,90,150,.35);\n  filter: drop-shadow(0 6px 12px rgba(0,140,220,.4));\n  letter-spacing: .06em;\n}\n.secondary-btn { background: rgba(255,255,255,.92); color: #0d5c96; box-shadow: inset 0 -4px 0 rgba(0,168,232,.5); }\n.ghost-btn { background: rgba(255,255,255,.7); color: #2b6ea3; }\n.topbar .ghost-btn { background: rgba(255,255,255,.75); color: #173f5f; }\n.blackboard {\n  background: linear-gradient(165deg, rgba(255,255,255,.95), rgba(214,241,255,.88));\n  border: none; border-radius: 6px; color: #173f5f;\n  clip-path: polygon(16px 0, 100% 0, calc(100% - 16px) 100%, 0 100%);\n  filter: drop-shadow(0 8px 16px rgba(25,100,160,.3));\n  box-shadow: none;\n}\n.question-text { color: #173f5f; font-weight: 800; }\n.result-text { color: #f2762e; }\n.grade-label { clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%); border-radius: 4px; }\n.game-head { color: #173f5f; text-shadow: 0 1px 0 rgba(255,255,255,.85); }\n.timer-bar { background: rgba(255,255,255,.75); box-shadow: 0 2px 8px rgba(25,100,160,.2); }\n.player-panel.me { box-shadow: inset 0 -5px 0 #00a8e8; }\n.answer-display { border: 2px solid rgba(120,200,245,.95); background: rgba(255,255,255,.95); }\n.keypad button {\n  font-family: inherit; border: none; border-radius: 6px;\n  clip-path: polygon(9px 0, 100% 0, calc(100% - 9px) 100%, 0 100%);\n  background: linear-gradient(180deg, #ffffff, #dff3ff); color: #173f5f;\n  box-shadow: inset 0 -4px 0 rgba(0,168,232,.45);\n  filter: drop-shadow(0 4px 8px rgba(25,100,160,.22));\n}\n.keypad button:active { background: #bdeaff; }\n.keypad button.decide {\n  background: linear-gradient(100deg, #0098e0, #35c4f5); color: #fff;\n  box-shadow: inset 0 -4px 0 rgba(0,90,150,.4);\n}\n.rules ul { color: #2b5a7d; font-weight: 700; }\n\n/* ===== 背景：シンプルな青空＋幾何学（絵柄なし） ===== */\nbody {\n  background:\n    radial-gradient(ellipse 55% 26% at 8% 4%, rgba(255,255,255,.95), rgba(255,255,255,0) 70%),\n    radial-gradient(ellipse 45% 22% at 92% 10%, rgba(255,255,255,.9), rgba(255,255,255,0) 70%),\n    radial-gradient(ellipse 60% 30% at 85% 88%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%),\n    linear-gradient(115deg, rgba(255,255,255,0) 42%, rgba(255,255,255,.35) 50%, rgba(255,255,255,0) 58%),\n    linear-gradient(180deg, #63bdf5 0%, #9fd9fa 30%, #d6f1fe 62%, #f2fbff 100%);\n  background-attachment: fixed;\n}\nbody::before {\n  content: \"\"; position: fixed; right: -70px; top: 46px; width: 230px; height: 230px;\n  border: 14px solid rgba(255,255,255,.5); border-radius: 50%;\n  box-shadow: 0 0 0 26px rgba(255,255,255,.16);\n  pointer-events: none; z-index: 0;\n}\nbody::after {\n  content: \"\"; position: fixed; left: -46px; bottom: 8%; width: 150px; height: 150px;\n  background: rgba(255,255,255,.28);\n  clip-path: polygon(50% 0, 100% 100%, 0 100%);\n  transform: rotate(-14deg);\n  pointer-events: none; z-index: 0;\n}\nmain, .topbar { position: relative; z-index: 1; }\n.card, .answer-box, .player-panel, .fighter, .lobby-player, .blackboard { padding-left: 22px; padding-right: 22px; }\n@media (max-width: 600px) {\n  .answer-box, .player-panel { padding-left: 16px; padding-right: 16px; }\n  .blackboard { padding-left: 20px; padding-right: 20px; }\n}\n\n/* 背景：装飾なし・見やすさ重視 */\nbody {\n  background: linear-gradient(180deg, #cfeeff 0%, #e8f7ff 45%, #f7fcff 100%);\n  background-attachment: fixed;\n}\nbody::before, body::after { display: none; }\n.topbar::after { display: none; }\n"],"/app.js":["text/javascript; charset=utf-8","import { generateMatch, timeLimitForGrade, pointsFor, isCorrect } from \"/questions.js\";\n\nconst $ = (id) => document.getElementById(id);\nconst screens = [\"home\", \"lobby\", \"game\", \"evolution\", \"battle\"];\n\nfunction showScreen(name) {\n  for (const s of screens) $(\"screen-\" + s).classList.toggle(\"hidden\", s !== name);\n  window.scrollTo({ top: 0 });\n}\n\nfunction showError(message) {\n  const el = $(\"errorMsg\");\n  el.textContent = message;\n  el.classList.remove(\"hidden\");\n  clearTimeout(showError._t);\n  showError._t = setTimeout(() => el.classList.add(\"hidden\"), 6000);\n}\n\nfunction escapeHtml(s) {\n  return String(s).replace(/[&<>\"']/g, (c) => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]));\n}\n\n\n// ---- サウンド（Web Audioで合成。音声ファイルなし） ----\nlet audioCtx = null;\nlet soundOn = localStorage.getItem(\"sansuu-sound\") !== \"off\";\nfunction ensureAudio() {\n  if (!soundOn) return null;\n  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }\n  if (audioCtx.state === \"suspended\") audioCtx.resume();\n  return audioCtx;\n}\nfunction tone(freq, dur = 0.12, type = \"sine\", vol = 0.15, delay = 0, slideTo = null) {\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const osc = ctx.createOscillator(), gain = ctx.createGain();\n  osc.type = type; osc.frequency.setValueAtTime(freq, t);\n  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);\n  gain.gain.setValueAtTime(vol, t);\n  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);\n  osc.connect(gain).connect(ctx.destination);\n  osc.start(t); osc.stop(t + dur + 0.02);\n}\nfunction noiseBurst(dur = 0.15, vol = 0.2, delay = 0) {\n  const ctx = ensureAudio(); if (!ctx) return;\n  const t = ctx.currentTime + delay;\n  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);\n  const data = buf.getChannelData(0);\n  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);\n  const src = ctx.createBufferSource(); src.buffer = buf;\n  const filter = ctx.createBiquadFilter(); filter.type = \"lowpass\"; filter.frequency.value = 900;\n  const gain = ctx.createGain(); gain.gain.value = vol;\n  src.connect(filter).connect(gain).connect(ctx.destination);\n  src.start(t);\n}\nconst sfx = {\n  click: () => tone(660, 0.06, \"triangle\", 0.08),\n  key: (n) => tone(500 + (Number(n) || 0) * 25, 0.05, \"square\", 0.04),\n  decide: () => { tone(880, 0.08, \"triangle\", 0.12); tone(1175, 0.1, \"triangle\", 0.12, 0.07); },\n  correct: () => [523, 659, 784].forEach((f, i) => tone(f, 0.14, \"triangle\", 0.16, i * 0.09)),\n  wrong: () => tone(220, 0.3, \"sawtooth\", 0.08, 0, 140),\n  timeout: () => { tone(392, 0.15, \"triangle\", 0.12); tone(330, 0.25, \"triangle\", 0.12, 0.16); },\n  tick: () => tone(1047, 0.05, \"square\", 0.05),\n  special: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.16, \"sine\", 0.16, i * 0.08)),\n  evolution: () => { tone(262, 0.9, \"sine\", 0.14, 0, 1047); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, \"triangle\", 0.15, 0.55 + i * 0.13)); },\n  hit: () => { noiseBurst(0.18, 0.25); tone(140, 0.18, \"sine\", 0.22, 0, 60); },\n  dodge: () => tone(900, 0.22, \"sine\", 0.1, 0, 300),\n  bigHit: () => { noiseBurst(0.4, 0.32); tone(90, 0.45, \"sine\", 0.3, 0, 40); [1568, 1175, 784].forEach((f, i) => tone(f, 0.2, \"sawtooth\", 0.06, i * 0.07)); },\n  win: () => [523, 523, 523, 659, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.5 : 0.16, \"triangle\", 0.18, i * 0.15)),\n  lose: () => [494, 440, 392, 330].forEach((f, i) => tone(f, 0.28, \"triangle\", 0.14, i * 0.22)),\n  start: () => [392, 523, 659].forEach((f, i) => tone(f, 0.14, \"triangle\", 0.15, i * 0.1)),\n};\ndocument.addEventListener(\"pointerdown\", () => ensureAudio(), { once: true });\ndocument.addEventListener(\"click\", (e) => {\n  if (e.target.closest(\"button\") && !e.target.closest(\".keypad\")) sfx.click();\n});\nconst soundBtn = document.createElement(\"button\");\nsoundBtn.type = \"button\";\nsoundBtn.textContent = soundOn ? \"音 ON\" : \"音 OFF\";\nsoundBtn.style.cssText = \"padding:5px 10px;border-radius:999px;border:1px solid rgba(46,140,200,.45);background:rgba(255,255,255,.65);font-size:12px;cursor:pointer;color:#144a73\";\nsoundBtn.onclick = () => {\n  soundOn = !soundOn;\n  localStorage.setItem(\"sansuu-sound\", soundOn ? \"on\" : \"off\");\n  soundBtn.textContent = soundOn ? \"音 ON\" : \"音 OFF\";\n  if (soundOn) { sfx.correct(); startBgm(); } else stopBgm();\n};\ndocument.querySelector(\".topbar\").insertBefore(soundBtn, document.getElementById(\"homeBtn\"));\n\n\n// ---- BGM（ローファイ風ループをWeb Audioで合成） ----\nlet bgmOn = localStorage.getItem(\"sansuu-bgm\") !== \"off\";\nlet bgmTimer = null, bgmStep = 0, bgmNextTime = 0, vinylNode = null;\nconst BGM_BPM = 72;\nconst BGM_CHORDS = [\n  { bass: 110.0, notes: [220.0, 261.6, 329.6, 392.0] },   // Am7\n  { bass: 87.3,  notes: [174.6, 220.0, 261.6, 329.6] },   // Fmaj7\n  { bass: 130.8, notes: [261.6, 329.6, 392.0, 493.9] },   // Cmaj7\n  { bass: 98.0,  notes: [196.0, 246.9, 293.7, 329.6] },   // G6\n];\nconst BGM_MELODY = [440.0, 523.3, 659.3, 587.3, 523.3, 440.0, 392.0, 329.6];\nfunction bgmTone(freq, at, dur, type, vol) {\n  const ctx = audioCtx; if (!ctx) return;\n  const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();\n  osc.type = type; osc.frequency.value = freq;\n  osc.detune.value = (Math.random() * 8 - 4);\n  filter.type = \"lowpass\"; filter.frequency.value = 1400;\n  gain.gain.setValueAtTime(0.0001, at);\n  gain.gain.exponentialRampToValueAtTime(vol, at + 0.08);\n  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);\n  osc.connect(filter).connect(gain).connect(ctx.destination);\n  osc.start(at); osc.stop(at + dur + 0.05);\n}\nfunction scheduleBgmOld() {\n  const ctx = audioCtx; if (!ctx || !bgmOn || !soundOn) return;\n  const beat = 60 / BGM_BPM;\n  while (bgmNextTime < ctx.currentTime + 0.6) {\n    const bar = Math.floor(bgmStep / 4) % 4;\n    const beatInBar = bgmStep % 4;\n    const chord = BGM_CHORDS[bar];\n    const at = Math.max(bgmNextTime, ctx.currentTime + 0.02);\n    if (beatInBar === 0) {\n      chord.notes.forEach((f) => bgmTone(f, at, beat * 4.2, \"triangle\", 0.028));\n      bgmTone(chord.bass, at, beat * 1.8, \"sine\", 0.09);\n    }\n    if (beatInBar === 2) bgmTone(chord.bass * 1.5, at, beat * 1.2, \"sine\", 0.05);\n    if (beatInBar === 1 || beatInBar === 3) noiseBurstAt(at, 0.05, 0.012);\n    if (Math.random() < 0.55) {\n      const note = BGM_MELODY[Math.floor(Math.random() * BGM_MELODY.length)];\n      bgmTone(note, at + beat * 0.5, beat * 1.4, \"sine\", 0.045);\n    }\n    bgmNextTime += beat;\n    bgmStep++;\n  }\n}\nfunction noiseBurstAt(at, dur, vol) {\n  const ctx = audioCtx; if (!ctx) return;\n  const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);\n  const data = buf.getChannelData(0);\n  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);\n  const src = ctx.createBufferSource(); src.buffer = buf;\n  const filter = ctx.createBiquadFilter(); filter.type = \"bandpass\"; filter.frequency.value = 1800;\n  const gain = ctx.createGain(); gain.gain.value = vol;\n  src.connect(filter).connect(gain).connect(ctx.destination);\n  src.start(at);\n}\nfunction startBgm() {\n  if (!bgmOn || !soundOn || bgmTimer) return;\n  const ctx = ensureAudio(); if (!ctx) return;\n  bgmNextTime = ctx.currentTime + 0.1;\n  bgmTimer = setInterval(scheduleBgm, 250);\n  scheduleBgm();\n}\nfunction stopBgm() {\n  if (bgmTimer) clearInterval(bgmTimer);\n  bgmTimer = null;\n}\ndocument.addEventListener(\"pointerdown\", () => startBgm());\nconst bgmBtn = document.createElement(\"button\");\nbgmBtn.type = \"button\";\nbgmBtn.textContent = bgmOn ? \"BGM ON\" : \"BGM OFF\";\nbgmBtn.style.cssText = \"padding:5px 10px;border-radius:999px;border:1px solid rgba(46,140,200,.45);background:rgba(255,255,255,.65);font-size:12px;cursor:pointer;color:#144a73\";\nbgmBtn.onclick = () => {\n  bgmOn = !bgmOn;\n  localStorage.setItem(\"sansuu-bgm\", bgmOn ? \"on\" : \"off\");\n  bgmBtn.textContent = bgmOn ? \"BGM ON\" : \"BGM OFF\";\n  if (bgmOn) startBgm(); else stopBgm();\n};\ndocument.querySelector(\".topbar\").insertBefore(bgmBtn, soundBtn);\n\n// ---- モンスター描画（オリジナルのSVG。学年で進化する） ----\nconst PALETTES = [\n  { body: \"#7bc96f\", dark: \"#3f7d38\", belly: \"#e8f6df\" },\n  { body: \"#f2a65a\", dark: \"#b96a25\", belly: \"#fdeedd\" },\n];\nfunction monsterSvg(slot, grade) {\n  const p = PALETTES[slot % 2];\n  const stage = Math.max(1, Math.min(6, grade));\n  const scale = 0.72 + stage * 0.09;\n  const horns = stage >= 2 ? `<path d=\"M32 30 L26 12 L42 22 Z\" fill=\"${p.dark}\"/><path d=\"M88 30 L94 12 L78 22 Z\" fill=\"${p.dark}\"/>` : \"\";\n  const wings = stage >= 4 ? `<path d=\"M18 62 Q-6 40 8 26 Q22 38 26 54 Z\" fill=\"${p.dark}\" opacity=\"0.75\"/><path d=\"M102 62 Q126 40 112 26 Q98 38 94 54 Z\" fill=\"${p.dark}\" opacity=\"0.75\"/>` : \"\";\n  const crown = stage >= 6 ? `<path d=\"M42 16 L48 4 L56 14 L64 4 L70 16 L68 24 L44 24 Z\" fill=\"#ffd166\" stroke=\"#c99700\" stroke-width=\"2\"/>` : \"\";\n  const spikes = stage >= 3 ? `<path d=\"M44 26 L52 12 L58 24 L66 12 L72 26 Z\" fill=\"${p.dark}\"/>` : \"\";\n  const eyeR = stage >= 5 ? 5 : 4;\n  return `<svg viewBox=\"0 0 120 120\" role=\"img\" aria-label=\"モンスター\">\n    <g transform=\"translate(60 62) scale(${scale}) translate(-60 -62)\">\n      ${wings}${horns}${spikes}${crown}\n      <ellipse cx=\"60\" cy=\"70\" rx=\"42\" ry=\"40\" fill=\"${p.body}\"/>\n      <ellipse cx=\"60\" cy=\"86\" rx=\"24\" ry=\"20\" fill=\"${p.belly}\"/>\n      <circle cx=\"44\" cy=\"62\" r=\"${eyeR + 3}\" fill=\"#fff\"/><circle cx=\"76\" cy=\"62\" r=\"${eyeR + 3}\" fill=\"#fff\"/>\n      <circle cx=\"44\" cy=\"63\" r=\"${eyeR}\" fill=\"#22252a\"/><circle cx=\"76\" cy=\"63\" r=\"${eyeR}\" fill=\"#22252a\"/>\n      <path d=\"M48 82 Q60 92 72 82\" fill=\"none\" stroke=\"#22252a\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n      <path d=\"M52 86 L55 93 L59 86 Z\" fill=\"#fff\"/><path d=\"M63 86 L66 93 L70 86 Z\" fill=\"#fff\"/>\n      <ellipse cx=\"36\" cy=\"108\" rx=\"11\" ry=\"6\" fill=\"${p.dark}\"/><ellipse cx=\"84\" cy=\"108\" rx=\"11\" ry=\"6\" fill=\"${p.dark}\"/>\n    </g></svg>`;\n}\n\nfunction playerPanelHtml(slot, player, grade, isMe) {\n  if (!player) return `<div class=\"player-panel\"><div class=\"pname\">待機中…</div></div>`;\n  const meta = [\n    player.connected === false ? \"切断中\" : \"\",\n    player.answered ? \"回答ずみ\" : \"\",\n    player.streak >= 2 ? `${player.streak}連続正解中` : \"\",\n    player.specials > 0 ? `必殺技×${player.specials}` : \"\",\n  ].filter(Boolean).join(\" / \");\n  return `<div class=\"player-panel${isMe ? \" me\" : \"\"}\">\n    <div class=\"pname\">${escapeHtml(player.name)}${isMe ? \"（あなた）\" : \"\"}</div>\n    <div class=\"monster\">${monsterSvg(slot, grade)}</div>\n    <div class=\"pscore\">${player.score}点</div>\n    <div class=\"pmeta\">${escapeHtml(meta)}</div>\n  </div>`;\n}\n\nfunction addLog(text) {\n  const li = document.createElement(\"li\");\n  li.textContent = text;\n  const log = $(\"gameLog\");\n  log.prepend(li);\n  while (log.children.length > 40) log.lastChild.remove();\n}\n\n// ---- 回答入力エリア（数字キーパッド） ----\nlet inputBuffers = [\"\", \"\"];\nlet inputEnabled = [false, false];\nlet inputLabels = [\"\", \"\"];\nlet onSubmitAnswer = null; // (slot, value) => void\nlet dualInput = false;\n\nfunction renderAnswerArea() {\n  const area = $(\"answerArea\");\n  const slots = dualInput ? [0, 1] : [0];\n  area.innerHTML = `<div class=\"answer-boxes${dualInput ? \" dual\" : \"\"}\">` + slots.map((slot) => `\n    <div class=\"answer-box\">\n      <div class=\"who\">${escapeHtml(inputLabels[slot] || \"答え\")}</div>\n      <div class=\"answer-display\" id=\"answerDisplay${slot}\"></div>\n      <div class=\"keypad\" data-slot=\"${slot}\">\n        ${[1,2,3,4,5,6,7,8,9].map((n) => `<button type=\"button\" data-key=\"${n}\">${n}</button>`).join(\"\")}\n        <button type=\"button\" data-key=\".\">.</button>\n        <button type=\"button\" data-key=\"0\">0</button>\n        <button type=\"button\" data-key=\"back\">消す</button>\n        <button type=\"button\" data-key=\"clear\">クリア</button>\n        <button type=\"button\" class=\"decide\" data-key=\"decide\" style=\"grid-column: span 2;\">決定</button>\n      </div>\n    </div>`).join(\"\") + \"</div>\";\n  area.querySelectorAll(\".keypad\").forEach((pad) => {\n    const slot = Number(pad.dataset.slot);\n    pad.addEventListener(\"click\", (e) => {\n      const btn = e.target.closest(\"button\");\n      if (!btn || !inputEnabled[slot]) return;\n      pressKey(slot, btn.dataset.key);\n    });\n  });\n  updateAnswerDisplays();\n}\n\nfunction pressKey(slot, key) {\n  if (!inputEnabled[slot]) return;\n  if (key === \"back\") inputBuffers[slot] = inputBuffers[slot].slice(0, -1);\n  else if (key === \"clear\") inputBuffers[slot] = \"\";\n  else if (key === \"decide\") {\n    if (inputBuffers[slot] === \"\" || inputBuffers[slot] === \".\") return;\n    sfx.decide();\n    const value = inputBuffers[slot];\n    inputEnabled[slot] = false;\n    updateAnswerDisplays();\n    if (onSubmitAnswer) onSubmitAnswer(slot, value);\n    return;\n  } else if (key === \".\") {\n    if (!inputBuffers[slot].includes(\".\")) inputBuffers[slot] += inputBuffers[slot] === \"\" ? \"0.\" : \".\";\n  } else if (inputBuffers[slot].replace(\".\", \"\").length < 9) {\n    inputBuffers[slot] += key;\n  }\n  if (/^[0-9.]$/.test(key)) sfx.key(key);\n  else if (key === \"back\" || key === \"clear\") sfx.click();\n  updateAnswerDisplays();\n}\n\nfunction updateAnswerDisplays() {\n  for (const slot of [0, 1]) {\n    const el = $(\"answerDisplay\" + slot);\n    if (!el) continue;\n    el.textContent = inputBuffers[slot] || \"答えを入力\";\n    el.classList.toggle(\"done\", !inputEnabled[slot] && inputBuffers[slot] !== \"\");\n    const pad = document.querySelector(`.keypad[data-slot=\"${slot}\"]`);\n    if (pad) pad.querySelectorAll(\"button\").forEach((b) => { b.disabled = !inputEnabled[slot]; });\n  }\n}\n\ndocument.addEventListener(\"keydown\", (e) => {\n  if ($(\"screen-game\").classList.contains(\"hidden\")) return;\n  if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName || \"\")) return;\n  const slot = 0;\n  if (/^[0-9]$/.test(e.key)) pressKey(slot, e.key);\n  else if (e.key === \".\") pressKey(slot, \".\");\n  else if (e.key === \"Backspace\") { pressKey(slot, \"back\"); e.preventDefault(); }\n  else if (e.key === \"Enter\") pressKey(slot, \"decide\");\n});\n\n// ---- 決戦表示（共通） ----\nlet battleAnimToken = 0;\nfunction renderBattle(battle, mySlot, onDone) {\n  showScreen(\"battle\");\n  const token = ++battleAnimToken;\n  $(\"battleResult\").textContent = \"\";\n  $(\"rematchBtn\").classList.add(\"hidden\");\n  $(\"rematchStatus\").textContent = \"\";\n  const logEl = $(\"battleLog\");\n  logEl.innerHTML = \"\";\n  const arena = $(\"battleArena\");\n  arena.innerHTML = battle.fighters.map((f, slot) => `\n    <div class=\"fighter\" id=\"fighter${slot}\">\n      <div class=\"fname\">${escapeHtml(f.name)}${slot === mySlot ? \"（あなた）\" : \"\"}</div>\n      <div class=\"monster\">${monsterSvg(slot, 6)}</div>\n      <div class=\"hp-bar\"><div class=\"hp-fill\" id=\"hpFill${slot}\" style=\"width:100%\"></div></div>\n      <div class=\"hp-text\" id=\"hpText${slot}\">HP ${f.maxHp} / ${f.maxHp}</div>\n      <div class=\"pmeta\">育成ポイント ${f.score}点</div>\n    </div>`).join(\"\");\n\n  let step = 0;\n  const tick = () => {\n    if (token !== battleAnimToken) return;\n    if (step >= battle.log.length) {\n      const w = battle.winner;\n      $(\"battleResult\").textContent =\n        w === -1 ? \"引き分け！\" :\n        mySlot === null || mySlot === undefined ? `${battle.fighters[w].name} の勝利！` :\n        w === mySlot ? \"あなたの勝利！\" : `${battle.fighters[w].name} の勝利…`;\n      if (w === -1) sfx.timeout();\n      else if (mySlot === null || mySlot === undefined || w === mySlot) sfx.win();\n      else sfx.lose();\n      if (onDone) onDone();\n      return;\n    }\n    const entry = battle.log[step++];\n    const atkName = battle.fighters[entry.actor].name;\n    const defSlot = 1 - entry.actor;\n    const li = document.createElement(\"li\");\n    if (entry.kind === \"dodge\") li.textContent = `${atkName} の攻撃！しかし ${battle.fighters[defSlot].name} は回避した！`;\n    else if (entry.kind === \"special\") li.textContent = `${atkName} の必殺技！${entry.damage}ダメージ！`;\n    else li.textContent = `${atkName} の${entry.kind}！${entry.damage}ダメージ！`;\n    logEl.prepend(li);\n    entry.hpAfter.forEach((hp, slot) => {\n      const max = battle.fighters[slot].maxHp;\n      const fill = $(\"hpFill\" + slot);\n      if (fill) {\n        fill.style.width = Math.max(0, (hp / max) * 100) + \"%\";\n        fill.classList.toggle(\"low\", hp / max < 0.3);\n      }\n      const text = $(\"hpText\" + slot);\n      if (text) text.textContent = `HP ${hp} / ${max}`;\n    });\n    if (entry.kind === \"dodge\") sfx.dodge();\n    else if (entry.kind === \"special\") sfx.bigHit();\n    else sfx.hit();\n    if (entry.kind !== \"dodge\") {\n      const el = $(\"fighter\" + defSlot);\n      if (el) { el.classList.remove(\"hit\"); void el.offsetWidth; el.classList.add(\"hit\"); }\n    }\n    setTimeout(tick, 1050);\n  };\n  setTimeout(tick, 900);\n}\n\n// 決戦シミュレーション（CPU・2人対戦用。オンラインはサーバーが確定する）\nfunction simulateBattleLocal(players) {\n  const fighters = players.map((p) => ({\n    name: p.name, maxHp: 300 + p.score, hp: 300 + p.score,\n    attack: 40 + Math.round(p.score / 12), specials: p.specials, score: p.score,\n  }));\n  const log = [];\n  let turn = fighters[0].score >= fighters[1].score ? 0 : 1;\n  let guard = 0;\n  while (fighters[0].hp > 0 && fighters[1].hp > 0 && guard < 60) {\n    guard++;\n    const atk = fighters[turn], def = fighters[1 - turn];\n    const useSpecial = atk.specials > 0 && (def.hp < atk.attack * 2.2 || Math.random() < 0.45);\n    if (useSpecial) {\n      atk.specials--;\n      const damage = Math.round(atk.attack * (1.8 + Math.random() * 0.7));\n      def.hp = Math.max(0, def.hp - damage);\n      log.push({ actor: turn, kind: \"special\", damage, hpAfter: [fighters[0].hp, fighters[1].hp] });\n    } else if (Math.random() < 0.12) {\n      log.push({ actor: turn, kind: \"dodge\", damage: 0, hpAfter: [fighters[0].hp, fighters[1].hp] });\n    } else {\n      const damage = Math.round(atk.attack * (0.75 + Math.random() * 0.6));\n      def.hp = Math.max(0, def.hp - damage);\n      const moves = [\"たいあたり\", \"ずつき\", \"ひっかき\", \"ジャンプキック\"];\n      log.push({ actor: turn, kind: moves[Math.floor(Math.random() * moves.length)], damage, hpAfter: [fighters[0].hp, fighters[1].hp] });\n    }\n    turn = 1 - turn;\n  }\n  const winner = fighters[0].hp === fighters[1].hp\n    ? (fighters[0].score === fighters[1].score ? -1 : fighters[0].score > fighters[1].score ? 0 : 1)\n    : (fighters[0].hp > fighters[1].hp ? 0 : 1);\n  return { fighters: fighters.map((f) => ({ name: f.name, maxHp: f.maxHp, score: f.score })), log, winner };\n}\n\n// ---- CPU対戦・同じ画面2人対戦（ブラウザ内エンジン） ----\nconst CPU_LEVELS = {\n  easy: { accuracy: 0.55, minDelay: 6000, maxDelay: 16000, label: \"CPU（やさしい）\" },\n  normal: { accuracy: 0.75, minDelay: 3500, maxDelay: 11000, label: \"CPU（ふつう）\" },\n  hard: { accuracy: 0.9, minDelay: 1800, maxDelay: 6500, label: \"CPU（つよい）\" },\n};\n\nlet local = null; // ローカル対戦の状態\nlet shortMode = localStorage.getItem(\"sansuu-short\") === \"1\";\nfunction perGrade() { return shortMode ? 2 : 5; }\nfunction renderModeToggle() {\n  $(\"modeNormalBtn\")?.classList.toggle(\"selected\", !shortMode);\n  $(\"modeShortBtn\")?.classList.toggle(\"selected\", shortMode);\n}\nfunction setShortMode(v) {\n  shortMode = v;\n  localStorage.setItem(\"sansuu-short\", v ? \"1\" : \"0\");\n  renderModeToggle();\n}\n\nfunction startLocalMatch(mode, names, cpuLevel) {\n  stopOnline();\n  dualInput = mode === \"local\";\n  local = {\n    mode,\n    cpu: mode === \"cpu\" ? CPU_LEVELS[cpuLevel] : null,\n    players: names.map((name) => ({ name, score: 0, streak: 0, specials: 0, correctCount: 0, connected: true, answered: false })),\n    questions: generateMatch(perGrade()),\n    qIndex: -1,\n    perGrade: perGrade(),\n    short: shortMode,\n    answers: [null, null],\n    deadline: 0,\n    timers: [],\n    finished: false,\n  };\n  $(\"gameLog\").innerHTML = \"\";\n  showScreen(\"game\");\n  nextLocalQuestion();\n}\n\nfunction localLater(ms, fn) {\n  const id = setTimeout(fn, ms);\n  local.timers.push(id);\n  return id;\n}\nfunction clearLocalTimers() {\n  if (!local) return;\n  local.timers.forEach(clearTimeout);\n  local.timers = [];\n}\n\nfunction renderLocalPlayers(grade) {\n  $(\"playersRow\").innerHTML = local.players\n    .map((p, slot) => playerPanelHtml(slot, p, grade, local.mode === \"cpu\" && slot === 0))\n    .join(\"\");\n}\n\nfunction nextLocalQuestion() {\n  clearLocalTimers();\n  local.qIndex++;\n  if (local.qIndex >= local.perGrade * 6) return finishLocalMatch();\n  const q = local.questions[local.qIndex];\n  if (local.qIndex > 0 && local.qIndex % local.perGrade === 0) {\n    sfx.evolution();\n    showScreen(\"evolution\");\n    $(\"evolutionTitle\").textContent = `進化フェーズ：小${q.grade}へ`;\n    $(\"evolutionText\").textContent = \"モンスターが進化した！ステータスが大きく上がった。\";\n    $(\"evolutionMonsters\").innerHTML = local.players\n      .map((p, slot) => playerPanelHtml(slot, p, q.grade, local.mode === \"cpu\" && slot === 0)).join(\"\");\n    localLater(2800, () => { showScreen(\"game\"); beginLocalQuestion(q); });\n    return;\n  }\n  beginLocalQuestion(q);\n}\n\nfunction beginLocalQuestion(q) {\n  const limit = timeLimitForGrade(q.grade, local.short);\n  local.answers = [null, null];\n  local.players.forEach((p) => { p.answered = false; });\n  local.deadline = Date.now() + limit * 1000;\n  $(\"gradeLabel\").textContent = `小${q.grade}`;\n  $(\"questionLabel\").textContent = `${(local.qIndex % local.perGrade) + 1}/${local.perGrade}問（全${local.qIndex + 1}/${local.perGrade * 6}問）`;\n  $(\"multiplierLabel\").textContent = `配点×${q.grade}`;\n  $(\"questionText\").textContent = q.text;\n  $(\"resultText\").textContent = \"\";\n  renderLocalPlayers(q.grade);\n  inputBuffers = [\"\", \"\"];\n  inputLabels = local.mode === \"local\"\n    ? [`1P ${local.players[0].name} の答え`, `2P ${local.players[1].name} の答え`]\n    : [`${local.players[0].name} の答え（キーボードも使えます）`, \"\"];\n  inputEnabled = [true, local.mode === \"local\"];\n  onSubmitAnswer = (slot, value) => submitLocalAnswer(slot, value);\n  renderAnswerArea();\n  startTimerDisplay(() => local.deadline, limit);\n\n  if (local.mode === \"cpu\") {\n    const gradeFactor = 1 + (q.grade - 1) * 0.25;\n    const delay = Math.min(\n      (local.cpu.minDelay + Math.random() * (local.cpu.maxDelay - local.cpu.minDelay)) * gradeFactor,\n      limit * 1000 - 300\n    );\n    localLater(delay, () => {\n      const correct = Math.random() < local.cpu.accuracy - (q.grade - 1) * 0.03;\n      const value = correct ? q.answer : q.answer + (Math.random() < 0.5 ? 1 : -1) * (1 + Math.floor(Math.random() * 5));\n      submitLocalAnswer(1, String(value));\n    });\n  }\n  localLater(limit * 1000 + 50, () => resolveLocalQuestion());\n}\n\nfunction submitLocalAnswer(slot, value) {\n  if (!local || local.finished || local.answers[slot] !== null) return;\n  if (Date.now() > local.deadline) return;\n  local.answers[slot] = { value, at: Date.now() };\n  local.players[slot].answered = true;\n  renderLocalPlayers(local.questions[local.qIndex].grade);\n  if (local.answers[0] && local.answers[1]) resolveLocalQuestion();\n}\n\nfunction resolveLocalQuestion() {\n  if (!local || local.finished) return;\n  clearLocalTimers();\n  stopTimerDisplay();\n  const q = local.questions[local.qIndex];\n  const limitMs = timeLimitForGrade(q.grade, local.short) * 1000;\n  const parts = local.players.map((p, slot) => {\n    const ans = local.answers[slot];\n    const correct = ans !== null && isCorrect(ans.value, q.answer);\n    let gained = 0;\n    if (correct) {\n      gained = pointsFor(q.grade, (local.deadline - ans.at) / limitMs);\n      p.score += gained;\n      p.correctCount++;\n      p.streak++;\n      if (p.streak % 3 === 0) { p.specials++; if (slot === 0) setTimeout(() => sfx.special(), 350); addLog(`${p.name} は3問連続正解で必殺技をひらめいた！`); }\n    } else {\n      p.streak = 0;\n    }\n    const sec = ans ? Math.round(((ans.at - (local.deadline - limitMs)) / 1000) * 10) / 10 : null;\n    return `${p.name}：${ans ? (correct ? `正解 +${gained}点（${sec}秒）` : \"不正解 ポイントなし\") : \"時間切れ ポイントなし\"}`;\n  });\n  $(\"resultText\").textContent = `正解は ${q.answer}${q.unit}`;\n  const myAns = local.answers[0];\n  if (!myAns) sfx.timeout();\n  else if (isCorrect(myAns.value, q.answer)) sfx.correct();\n  else sfx.wrong();\n  addLog(`小${q.grade} ${(local.qIndex % local.perGrade) + 1}問目　${parts.join(\"　/　\")}`);\n  inputEnabled = [false, false];\n  updateAnswerDisplays();\n  renderLocalPlayers(q.grade);\n  localLater(2200, nextLocalQuestion);\n}\n\nfunction finishLocalMatch() {\n  local.finished = true;\n  const battle = simulateBattleLocal(local.players);\n  renderBattle(battle, local.mode === \"cpu\" ? 0 : null, () => {\n    const btn = $(\"rematchBtn\");\n    btn.textContent = \"もう一度対戦する\";\n    btn.classList.remove(\"hidden\");\n    btn.onclick = () => {\n      const names = local.players.map((p) => p.name);\n      const level = Object.keys(CPU_LEVELS).find((k) => CPU_LEVELS[k] === local.cpu) || \"normal\";\n      startLocalMatch(local.mode, names, level);\n    };\n  });\n}\n\n// ---- タイマー表示 ----\nlet timerInterval = null;\nfunction startTimerDisplay(getDeadline, limitSec, offsetMs = 0) {\n  stopTimerDisplay();\n  let lastTickSec = null;\n  const update = () => {\n    const remainMs = getDeadline() - (Date.now() + offsetMs);\n    const remainSec = Math.max(0, Math.ceil(remainMs / 1000));\n    if (remainSec <= 3 && remainSec >= 1 && remainSec !== lastTickSec) { lastTickSec = remainSec; sfx.tick(); }\n    $(\"timerLabel\").textContent = `${remainSec}秒`;\n    $(\"timerLabel\").classList.toggle(\"urgent\", remainSec <= 5);\n    const fill = $(\"timerFill\");\n    fill.style.width = Math.max(0, Math.min(100, (remainMs / (limitSec * 1000)) * 100)) + \"%\";\n    fill.classList.toggle(\"urgent\", remainSec <= 5);\n    if (remainMs <= 0) stopTimerDisplay();\n  };\n  update();\n  timerInterval = setInterval(update, 200);\n}\nfunction stopTimerDisplay() {\n  if (timerInterval) clearInterval(timerInterval);\n  timerInterval = null;\n}\n\n// ---- オンライン対戦クライアント ----\nlet online = null; // { code, token, slot, name, ws, intentionalClose, reconnects, offset, battleKey, lastPhase }\n\nfunction saveOnlineSession() {\n  if (online) localStorage.setItem(\"sansuu-online\", JSON.stringify({ code: online.code, token: online.token, slot: online.slot, name: online.name, at: Date.now() }));\n}\nfunction loadOnlineSession() {\n  try {\n    const s = JSON.parse(localStorage.getItem(\"sansuu-online\") || \"null\");\n    if (s && Date.now() - s.at < 2 * 60 * 60 * 1000) return s;\n  } catch {}\n  return null;\n}\nfunction clearOnlineSession() { localStorage.removeItem(\"sansuu-online\"); }\n\nasync function createRoom(name) {\n  const res = await fetch(\"/api/rooms\", {\n    method: \"POST\", headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ name, short: shortMode }),\n  });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋を作れませんでした。\");\n  return data;\n}\n\nasync function joinRoom(code, name) {\n  const res = await fetch(`/api/rooms/${encodeURIComponent(code)}/join`, {\n    method: \"POST\", headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ name }),\n  });\n  const data = await res.json().catch(() => ({}));\n  if (!res.ok) throw new Error(data.error || \"部屋に入れませんでした。\");\n  return data;\n}\n\nfunction connectOnline(session) {\n  stopLocal();\n  dualInput = false;\n  online = { ...session, ws: null, intentionalClose: false, reconnects: 0, offset: 0, battleKey: \"\", lastPhase: \"\" };\n  saveOnlineSession();\n  $(\"roomCode\").textContent = online.code;\n  $(\"inviteLink\").value = `${location.origin}${location.pathname}?room=${online.code}`;\n  $(\"copyMsg\").textContent = \"\";\n  showScreen(\"lobby\");\n  $(\"lobbyStatus\").textContent = \"接続中…\";\n  openWebSocket();\n}\n\nfunction openWebSocket() {\n  if (!online) return;\n  const proto = location.protocol === \"https:\" ? \"wss:\" : \"ws:\";\n  const ws = new WebSocket(`${proto}//${location.host}/ws?room=${online.code}&token=${online.token}`);\n  online.ws = ws;\n  ws.addEventListener(\"open\", () => { online.reconnects = 0; });\n  ws.addEventListener(\"message\", (event) => {\n    let msg;\n    try { msg = JSON.parse(event.data); } catch { return; }\n    handleOnlineMessage(msg);\n  });\n  ws.addEventListener(\"close\", (event) => {\n    if (!online || online.intentionalClose) return;\n    if (event.code === 4001) {\n      showError(\"部屋の期限が切れました。新しい部屋を作ってください。\");\n      clearOnlineSession();\n      online = null;\n      showScreen(\"home\");\n      return;\n    }\n    online.reconnects++;\n    const wait = Math.min(1000 * 2 ** (online.reconnects - 1), 10000);\n    const statusEl = online.lastPhase === \"lobby\" || !online.lastPhase ? $(\"lobbyStatus\") : $(\"resultText\");\n    if (statusEl) statusEl.textContent = `接続が切れました。再接続しています…（${online.reconnects}回目）`;\n    setTimeout(() => { if (online && !online.intentionalClose) openWebSocket(); }, wait);\n  });\n}\n\nfunction sendOnline(msg) {\n  if (online?.ws?.readyState === WebSocket.OPEN) online.ws.send(JSON.stringify(msg));\n}\n\nfunction stopOnline() {\n  if (online) {\n    online.intentionalClose = true;\n    try { online.ws?.close(); } catch {}\n    online = null;\n  }\n  stopTimerDisplay();\n}\nfunction stopLocal() {\n  clearLocalTimers();\n  local = null;\n  stopTimerDisplay();\n}\n\nfunction handleOnlineMessage(msg) {\n  if (!online) return;\n  if (msg.serverNow) online.offset = msg.serverNow - Date.now();\n  if (msg.type === \"error\") { showError(msg.message); return; }\n  if (msg.type === \"welcome\") { online.slot = msg.slot; saveOnlineSession(); return; }\n  if (msg.type === \"result\") {\n    $(\"resultText\").textContent = `正解は ${msg.correctAnswer}${msg.unit}`;\n    const pg = msg.perGrade || online.perGrade || 5;\n    const grade = Math.floor(msg.qIndex / pg) + 1;\n    const parts = msg.results.map((r, slot) => {\n      const name = online.lastPlayers?.[slot]?.name || `${slot + 1}P`;\n      return `${name}：${r.answered ? (r.correct ? `正解 +${r.gained}点（${r.seconds}秒）` : \"不正解 ポイントなし\") : \"時間切れ ポイントなし\"}`;\n    });\n    addLog(`小${grade} ${(msg.qIndex % pg) + 1}問目　${parts.join(\"　/　\")}`);\n    const myResult = msg.results[online.slot];\n    if (myResult && !myResult.answered) sfx.timeout();\n    else if (myResult && myResult.correct) sfx.correct();\n    else if (myResult) sfx.wrong();\n    msg.results.forEach((r, slot) => {\n      if (r.specialGained && slot === online.slot) setTimeout(() => sfx.special(), 350);\n      if (r.specialGained) addLog(`${online.lastPlayers?.[slot]?.name || slot + 1 + \"P\"} は3問連続正解で必殺技をひらめいた！`);\n    });\n    online.lastPlayers = msg.players;\n    $(\"playersRow\").innerHTML = msg.players.map((p, slot) => playerPanelHtml(slot, p, grade, slot === online.slot)).join(\"\");\n    inputEnabled = [false, false];\n    updateAnswerDisplays();\n    stopTimerDisplay();\n    return;\n  }\n  if (msg.type !== \"state\") return;\n\n  if (msg.perGrade) online.perGrade = msg.perGrade;\n  const prevPhase = online.lastPhase;\n  online.lastPhase = msg.phase;\n  online.lastPlayers = msg.players;\n\n  if (msg.phase === \"lobby\") {\n    battleAnimToken++;\n    showScreen(\"lobby\");\n    renderLobby(msg);\n    return;\n  }\n  if (msg.phase === \"evolution\") {\n    if (prevPhase !== \"evolution\") sfx.evolution();\n    showScreen(\"evolution\");\n    $(\"evolutionTitle\").textContent = `進化フェーズ：小${msg.evolutionGrade}へ`;\n    $(\"evolutionText\").textContent = \"モンスターが進化した！ステータスが大きく上がった。\";\n    $(\"evolutionMonsters\").innerHTML = msg.players\n      .map((p, slot) => playerPanelHtml(slot, p, msg.evolutionGrade, slot === online.slot)).join(\"\");\n    return;\n  }\n  if (msg.phase === \"question\" || msg.phase === \"reveal\") {\n    const q = msg.question;\n    const isNewQuestion = online.currentQIndex !== q.index;\n    if (isNewQuestion) {\n      if (q.index === 0) sfx.start();\n      online.currentQIndex = q.index;\n      if (q.index === 0) $(\"gameLog\").innerHTML = \"\";\n      inputBuffers = [\"\", \"\"];\n      $(\"resultText\").textContent = \"\";\n    }\n    showScreen(\"game\");\n    $(\"gradeLabel\").textContent = `小${q.grade}`;\n    $(\"questionLabel\").textContent = `${q.numberInGrade}/${msg.perGrade || 5}問（全${q.index + 1}/${msg.totalQuestions || 30}問）`;\n    $(\"multiplierLabel\").textContent = `配点×${q.multiplier}`;\n    $(\"questionText\").textContent = q.text;\n    $(\"playersRow\").innerHTML = msg.players\n      .map((p, slot) => playerPanelHtml(slot, p, q.grade, slot === online.slot)).join(\"\");\n    const me = msg.players[online.slot];\n    const alreadyAnswered = Boolean(me?.answered);\n    if (isNewQuestion || !$(\"answerDisplay0\")) {\n      inputLabels = [`${me?.name || \"あなた\"} の答え（キーボードも使えます）`, \"\"];\n      onSubmitAnswer = (slot, value) => sendOnline({ type: \"answer\", value });\n      renderAnswerArea();\n    }\n    inputEnabled = [msg.phase === \"question\" && !alreadyAnswered, false];\n    if (alreadyAnswered && inputBuffers[0] === \"\") inputBuffers[0] = \"回答ずみ\";\n    updateAnswerDisplays();\n    if (msg.phase === \"question\") {\n      startTimerDisplay(() => q.deadline, q.timeLimit, online.offset);\n    } else {\n      stopTimerDisplay();\n    }\n    return;\n  }\n  if (msg.phase === \"battle\" || msg.phase === \"finished\") {\n    const key = JSON.stringify([msg.battle.fighters, msg.battle.log.length, msg.battle.winner]);\n    if (online.battleKey !== key) {\n      online.battleKey = key;\n      renderBattle(msg.battle, online.slot, () => updateRematchUi(msg));\n    } else if (msg.phase === \"finished\") {\n      updateRematchUi(msg);\n    }\n    if (msg.phase === \"finished\") updateRematchUi(msg);\n    return;\n  }\n}\n\nfunction updateRematchUi(msg) {\n  if (!online) return;\n  const btn = $(\"rematchBtn\");\n  btn.textContent = \"再戦する\";\n  btn.classList.remove(\"hidden\");\n  btn.disabled = Boolean(msg.rematch?.[online.slot]);\n  btn.onclick = () => { sendOnline({ type: \"rematch\" }); btn.disabled = true; };\n  const other = msg.rematch?.[1 - online.slot];\n  $(\"rematchStatus\").textContent =\n    msg.rematch?.[online.slot] && !other ? \"相手の再戦希望を待っています…\" :\n    other && !msg.rematch?.[online.slot] ? \"相手が再戦を希望しています。\" : \"\";\n}\n\nfunction renderLobby(msg) {\n  $(\"roomCode\").textContent = msg.code;\n  document.querySelector(\"#screen-lobby h2\").textContent = msg.short ? \"対戦部屋（ショート・全12問）\" : \"対戦部屋（通常・全30問）\";\n  $(\"inviteLink\").value = `${location.origin}${location.pathname}?room=${msg.code}`;\n  $(\"lobbyPlayers\").innerHTML = msg.players.map((p, slot) => {\n    if (!p) return `<div class=\"lobby-player empty\">相手の参加を待っています…</div>`;\n    const state = [!p.connected ? \"切断中\" : \"接続中\", p.ready ? \"じゅんびOK\" : \"準備中\"].join(\" / \");\n    return `<div class=\"lobby-player${p.ready ? \" ready\" : \"\"}\">\n      <div class=\"pname\">${escapeHtml(p.name)}${slot === online.slot ? \"（あなた）\" : \"\"}${slot === 0 ? \" ・部屋の主\" : \"\"}</div>\n      <div class=\"monster\">${monsterSvg(slot, 1)}</div>\n      <div class=\"pstate\">${state}</div>\n    </div>`;\n  }).join(\"\");\n  const me = msg.players[online.slot];\n  const other = msg.players[1 - online.slot];\n  $(\"readyBtn\").textContent = me?.ready ? \"じゅんびOKを取り消す\" : \"じゅんびOK\";\n  const isHost = online.slot === 0;\n  $(\"startBtn\").classList.toggle(\"hidden\", !isHost);\n  $(\"startBtn\").disabled = !(other && me?.ready && other.ready);\n  $(\"lobbyStatus\").textContent =\n    !other ? \"招待リンクを相手に送ってください。相手が入ると対戦できます。\" :\n    !me?.ready || !other.ready ? \"2人とも「じゅんびOK」になると開始できます。\" :\n    isHost ? \"準備完了！「試合を開始する」を押してください。\" : \"準備完了！部屋の主が開始するのを待っています。\";\n}\n\n// ---- 画面の配線 ----\nfunction cleanName(value, fallback) {\n  const n = String(value || \"\").trim().slice(0, 12);\n  return n || fallback;\n}\n\n$(\"modeNormalBtn\").addEventListener(\"click\", () => setShortMode(false));\n$(\"modeShortBtn\").addEventListener(\"click\", () => setShortMode(true));\nrenderModeToggle();\n$(\"createRoomBtn\").addEventListener(\"click\", async () => {\n  const name = cleanName($(\"onlineName\").value, \"プレイヤー1\");\n  $(\"createRoomBtn\").disabled = true;\n  try {\n    const data = await createRoom(name);\n    connectOnline({ code: data.code, token: data.token, slot: data.slot, name });\n  } catch (e) {\n    showError(e.message);\n  } finally {\n    $(\"createRoomBtn\").disabled = false;\n  }\n});\n\n$(\"joinRoomBtn\").addEventListener(\"click\", async () => {\n  const code = $(\"joinCode\").value.trim().toUpperCase();\n  const name = cleanName($(\"onlineName\").value, \"プレイヤー2\");\n  if (!/^[A-Z0-9]{6}$/.test(code)) return showError(\"部屋コードは6文字です。招待リンクから開くか、コードを確認してください。\");\n  $(\"joinRoomBtn\").disabled = true;\n  try {\n    const data = await joinRoom(code, name);\n    connectOnline({ code: data.code, token: data.token, slot: data.slot, name });\n  } catch (e) {\n    showError(e.message);\n  } finally {\n    $(\"joinRoomBtn\").disabled = false;\n  }\n});\n\n$(\"copyLinkBtn\").addEventListener(\"click\", async () => {\n  const link = $(\"inviteLink\").value;\n  try {\n    await navigator.clipboard.writeText(link);\n    $(\"copyMsg\").textContent = \"コピーしました。LINEやXなどで相手に送ってください。\";\n  } catch {\n    $(\"inviteLink\").select();\n    $(\"copyMsg\").textContent = \"リンクを選択しました。長押し（またはCtrl+C）でコピーしてください。\";\n  }\n});\n\n$(\"readyBtn\").addEventListener(\"click\", () => {\n  const me = online?.lastPlayers?.[online.slot];\n  sendOnline({ type: \"ready\", ready: !me?.ready });\n});\n$(\"startBtn\").addEventListener(\"click\", () => sendOnline({ type: \"start\" }));\n$(\"leaveBtn\").addEventListener(\"click\", () => {\n  stopOnline();\n  clearOnlineSession();\n  showScreen(\"home\");\n});\n\n$(\"cpuStartBtn\").addEventListener(\"click\", () => {\n  const name = cleanName($(\"cpuName\").value, \"プレイヤー\");\n  const level = $(\"cpuLevel\").value;\n  startLocalMatch(\"cpu\", [name, CPU_LEVELS[level].label], level);\n});\n$(\"localStartBtn\").addEventListener(\"click\", () => {\n  startLocalMatch(\"local\", [cleanName($(\"localName1\").value, \"1P\"), cleanName($(\"localName2\").value, \"2P\")], \"normal\");\n});\n\nfunction goHome() {\n  stopOnline();\n  stopLocal();\n  battleAnimToken++;\n  showScreen(\"home\");\n  refreshResumeButton();\n}\n$(\"homeBtn\").addEventListener(\"click\", goHome);\n$(\"battleHomeBtn\").addEventListener(\"click\", goHome);\n\n// 前回の部屋へ戻るボタン\nfunction refreshResumeButton() {\n  const session = loadOnlineSession();\n  let btn = $(\"resumeBtn\");\n  if (!session) { btn?.remove(); return; }\n  if (!btn) {\n    btn = document.createElement(\"button\");\n    btn.id = \"resumeBtn\";\n    btn.className = \"secondary-btn\";\n    btn.type = \"button\";\n    btn.style.width = \"100%\";\n    btn.style.marginTop = \"12px\";\n    $(\"createRoomBtn\").after(btn);\n    btn.addEventListener(\"click\", () => {\n      const s = loadOnlineSession();\n      if (s) connectOnline(s);\n    });\n  }\n  btn.textContent = `前回の部屋（${session.code}）に戻る`;\n}\n\n// 招待リンク（?room=CODE）で開かれたらコードを入れておく\nconst roomParam = new URLSearchParams(location.search).get(\"room\");\nif (roomParam) {\n  $(\"joinCode\").value = roomParam.toUpperCase().slice(0, 6);\n}\nrefreshResumeButton();\nshowScreen(\"home\");\n\n// ---- BGM v2：Kawaii Future Bass風（明るいコード＋プラック＋四つ打ち） ----\nconst BGM2_BPM = 126;\nconst BGM2_CHORDS = [\n  { bass: 87.3, notes: [349.2, 440.0, 523.3] },   // F\n  { bass: 98.0, notes: [392.0, 493.9, 587.3] },   // G\n  { bass: 82.4, notes: [329.6, 392.0, 493.9] },   // Em\n  { bass: 110.0, notes: [440.0, 523.3, 659.3] },  // Am\n];\nconst BGM2_MELODY = [698.5, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.3, 587.3];\nfunction bgm2Kick(at) {\n  const ctx = audioCtx; if (!ctx) return;\n  const osc = ctx.createOscillator(), gain = ctx.createGain();\n  osc.type = \"sine\";\n  osc.frequency.setValueAtTime(150, at);\n  osc.frequency.exponentialRampToValueAtTime(48, at + 0.12);\n  gain.gain.setValueAtTime(0.22, at);\n  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.16);\n  osc.connect(gain).connect(ctx.destination);\n  osc.start(at); osc.stop(at + 0.2);\n}\nfunction bgm2Stab(freq, at) {\n  const ctx = audioCtx; if (!ctx) return;\n  [-7, 0, 7].forEach((detune) => {\n    const osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();\n    osc.type = \"sawtooth\"; osc.frequency.value = freq; osc.detune.value = detune;\n    filter.type = \"lowpass\";\n    filter.frequency.setValueAtTime(3200, at);\n    filter.frequency.exponentialRampToValueAtTime(900, at + 0.28);\n    gain.gain.setValueAtTime(0.016, at);\n    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);\n    osc.connect(filter).connect(gain).connect(ctx.destination);\n    osc.start(at); osc.stop(at + 0.35);\n  });\n}\nfunction scheduleBgm() {\n  const ctx = audioCtx; if (!ctx || !bgmOn || !soundOn) return;\n  const beat = 60 / BGM2_BPM;\n  while (bgmNextTime < ctx.currentTime + 0.6) {\n    const bar = Math.floor(bgmStep / 4) % 4;\n    const beatInBar = bgmStep % 4;\n    const chord = BGM2_CHORDS[bar];\n    const at = Math.max(bgmNextTime, ctx.currentTime + 0.02);\n    bgm2Kick(at);\n    noiseBurstAt(at + beat / 2, 0.04, 0.018);\n    if (beatInBar === 0 || beatInBar === 2) chord.notes.forEach((f) => bgm2Stab(f, at));\n    if (beatInBar === 0) bgmTone(chord.bass, at, beat * 1.6, \"triangle\", 0.11);\n    if (beatInBar === 2) bgmTone(chord.bass * 2, at, beat * 0.9, \"triangle\", 0.06);\n    if (Math.random() < 0.75) {\n      const note = BGM2_MELODY[(bgmStep + Math.floor(Math.random() * 3)) % BGM2_MELODY.length];\n      bgmTone(note, at + beat / 2, beat * 0.9, \"square\", 0.022);\n      bgmTone(note * 2, at + beat / 2, beat * 0.5, \"sine\", 0.012);\n    }\n    bgmNextTime += beat;\n    bgmStep++;\n  }\n}\n"],"/questions.js":["text/javascript; charset=utf-8","// 小学1〜6年生の問題を自動生成する共通モジュール。\n// サーバー（Durable Object）とブラウザ（CPU対戦・2人対戦）の両方から使う。\n// 答えは数値（整数または小数）。負の数にはならない。\n\nconst ri = (min, max) => min + Math.floor(Math.random() * (max - min + 1));\nconst pick = (arr) => arr[Math.floor(Math.random() * arr.length)];\nconst round2 = (n) => Math.round(n * 100) / 100;\n\nfunction grade1() {\n  const kind = ri(0, 3);\n  if (kind === 0) { const a = ri(2, 19), b = ri(2, 20 - Math.min(a, 18)); return { text: `${a} + ${b} = ?`, answer: a + b, unit: \"\" }; }\n  if (kind === 1) { const a = ri(5, 20), b = ri(1, a - 1); return { text: `${a} - ${b} = ?`, answer: a - b, unit: \"\" }; }\n  if (kind === 2) { const a = ri(1, 9), b = ri(1, 9), c = ri(1, 9); return { text: `3つの数の計算：${a} + ${b} + ${c} = ?`, answer: a + b + c, unit: \"\" }; }\n  const b = ri(2, 9), ans = ri(2, 9); return { text: `□ + ${b} = ${ans + b}　□に入る数は？`, answer: ans, unit: \"\" };\n}\n\nfunction grade2() {\n  const kind = ri(0, 3);\n  if (kind === 0) { const a = ri(2, 9), b = ri(2, 9); return { text: `${a} × ${b} = ?`, answer: a * b, unit: \"\" }; }\n  if (kind === 1) {\n    const startH = ri(6, 10), startM = pick([0, 10, 15, 20, 30, 40, 45, 50]);\n    const diff = pick([15, 20, 25, 30, 35, 40, 45, 50]);\n    const endTotal = startH * 60 + startM + diff;\n    const endH = Math.floor(endTotal / 60), endM = endTotal % 60;\n    return { text: `時刻の計算：午前${startH}時${startM}分から午前${endH}時${endM}分まで何分間ですか`, answer: diff, unit: \"分\" };\n  }\n  if (kind === 2) { const m = ri(1, 9), cm = ri(5, 95); return { text: `${m}m${cm}cm は何cmですか`, answer: m * 100 + cm, unit: \"cm\" }; }\n  const a = ri(120, 899), b = ri(50, 400);\n  return Math.random() < 0.5\n    ? { text: `${a} + ${b} = ?`, answer: a + b, unit: \"\" }\n    : { text: `${a + b} - ${b} = ?`, answer: a, unit: \"\" };\n}\n\nfunction grade3() {\n  const kind = ri(0, 3);\n  if (kind === 0) {\n    const b = ri(3, 9), q = ri(3, 12), r = ri(1, b - 1);\n    return { text: `あまりのあるわり算：${b * q + r} ÷ ${b} の商（答えの整数部分）は？`, answer: q, unit: \"\" };\n  }\n  if (kind === 1) { const a = ri(12, 49), b = ri(2, 9); return { text: `${a} × ${b} = ?`, answer: a * b, unit: \"\" }; }\n  if (kind === 2) {\n    const den = pick([2, 3, 4, 5, 6, 8]), num = ri(1, den - 1), whole = den * ri(2, 9);\n    return { text: `${whole} の ${num}/${den} はいくつですか`, answer: (whole / den) * num, unit: \"\" };\n  }\n  const a = round2(ri(11, 99) / 10), b = round2(ri(11, 99) / 10);\n  return { text: `${a} + ${b} = ?`, answer: round2(a + b), unit: \"\" };\n}\n\nfunction grade4() {\n  const kind = ri(0, 3);\n  if (kind === 0) { const a = ri(21, 89), b = ri(12, 49); return { text: `${a} × ${b} = ?`, answer: a * b, unit: \"\" }; }\n  if (kind === 1) { const a = round2(ri(12, 99) / 10), b = ri(2, 9); return { text: `${a} × ${b} = ?`, answer: round2(a * b), unit: \"\" }; }\n  if (kind === 2) { const w = ri(4, 25), h = ri(3, 20); return { text: `たて${h}cm、横${w}cmの長方形の面積は何cm²ですか`, answer: w * h, unit: \"cm²\" }; }\n  const b = ri(3, 9), q = ri(21, 99);\n  return { text: `${b * q} ÷ ${b} = ?`, answer: q, unit: \"\" };\n}\n\nfunction grade5() {\n  const kind = ri(0, 3);\n  if (kind === 0) {\n    const nums = Array.from({ length: 4 }, () => ri(5, 40));\n    const avg = nums.reduce((s, n) => s + n, 0) / 4;\n    if (Number.isInteger(avg)) return { text: `${nums.join(\"、\")} の平均はいくつですか`, answer: avg, unit: \"\" };\n    const base = ri(8, 30);\n    const set = [base - 2, base + 2, base - 4, base + 4];\n    return { text: `${set.join(\"、\")} の平均はいくつですか`, answer: base, unit: \"\" };\n  }\n  if (kind === 1) {\n    const pct = pick([10, 20, 25, 30, 40, 50, 60, 75, 80]);\n    const whole = pick([200, 400, 500, 800, 1000, 1200, 2000]);\n    return { text: `${whole}円の ${pct}% は何円ですか`, answer: (whole * pct) / 100, unit: \"円\" };\n  }\n  if (kind === 2) { const base = ri(4, 30) * 2, h = ri(3, 20); return { text: `底辺${base}cm、高さ${h}cmの三角形の面積は何cm²ですか`, answer: (base * h) / 2, unit: \"cm²\" }; }\n  const b = pick([2, 4, 5, 8, 10, 20, 25]), q = round2(ri(12, 99) / 10);\n  return { text: `${round2(b * q)} ÷ ${b} = ?`, answer: q, unit: \"\" };\n}\n\nfunction grade6() {\n  const kind = ri(0, 3);\n  if (kind === 0) {\n    const ms = pick([5, 10, 15, 20, 25]);\n    return { text: `速さ（単位の変換）：秒速${ms}mは時速何kmですか`, answer: round2(ms * 3.6), unit: \"km\" };\n  }\n  if (kind === 1) {\n    const a = ri(2, 9), b = ri(2, 9), k = ri(2, 12);\n    return { text: `${a} : ${b} = ${a * k} : □　□に入る数は？`, answer: b * k, unit: \"\" };\n  }\n  if (kind === 2) {\n    const speed = pick([40, 50, 60, 80]), hours = pick([1.5, 2, 2.5, 3, 4]);\n    return { text: `時速${speed}kmで ${hours}時間進むと何km進みますか`, answer: speed * hours, unit: \"km\" };\n  }\n  const r = ri(2, 15);\n  return { text: `半径${r}cmの円の円周は何cmですか（円周率は3.14）`, answer: round2(2 * r * 3.14), unit: \"cm\" };\n}\n\nconst GENERATORS = [grade1, grade2, grade3, grade4, grade5, grade6];\n\nexport function generateQuestion(grade) {\n  const q = GENERATORS[grade - 1]();\n  return { grade, text: q.text, answer: q.answer, unit: q.unit };\n}\n\n// 小1〜小6 × 各perGrade問を生成する（通常5問=全30問、ショート2問=全12問）\nexport function generateMatch(perGrade = 5) {\n  const questions = [];\n  for (let grade = 1; grade <= 6; grade++) {\n    for (let i = 0; i < perGrade; i++) questions.push(generateQuestion(grade));\n  }\n  return questions;\n}\n\nexport function timeLimitForGrade(grade, short = false) {\n  if (short) return grade <= 3 ? 20 : 30;\n  return grade <= 3 ? 30 : 45;\n}\n\n// 正解時のポイント：基礎10点＋速さボーナス最大20点、学年倍率をかける\nexport function pointsFor(grade, remainingRatio) {\n  const ratio = Math.max(0, Math.min(1, remainingRatio));\n  return Math.round((10 + ratio * 20) * grade);\n}\n\nexport function isCorrect(given, answer) {\n  if (given === null || given === undefined || given === \"\") return false;\n  const n = Number(given);\n  if (!Number.isFinite(n)) return false;\n  return Math.abs(n - answer) < 0.001;\n}\n"]};

function serveStatic(pathname) {
  const entry = STATIC_FILES[pathname];
  if (!entry) {
    return new Response("見つかりませんでした。", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const body = entry[2] === "base64"
    ? Uint8Array.from(atob(entry[1]), (c) => c.charCodeAt(0))
    : entry[1];
  return new Response(body, { headers: { "content-type": entry[0], "cache-control": "no-cache" } });
}

// 小学1〜6年生の問題を自動生成する共通モジュール。
// サーバー（Durable Object）とブラウザ（CPU対戦・2人対戦）の両方から使う。
// 答えは数値（整数または小数）。負の数にはならない。

const ri = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const round2 = (n) => Math.round(n * 100) / 100;

function grade1() {
  const kind = ri(0, 3);
  if (kind === 0) { const a = ri(2, 19), b = ri(2, 20 - Math.min(a, 18)); return { text: `${a} + ${b} = ?`, answer: a + b, unit: "" }; }
  if (kind === 1) { const a = ri(5, 20), b = ri(1, a - 1); return { text: `${a} - ${b} = ?`, answer: a - b, unit: "" }; }
  if (kind === 2) { const a = ri(1, 9), b = ri(1, 9), c = ri(1, 9); return { text: `3つの数の計算：${a} + ${b} + ${c} = ?`, answer: a + b + c, unit: "" }; }
  const b = ri(2, 9), ans = ri(2, 9); return { text: `□ + ${b} = ${ans + b}　□に入る数は？`, answer: ans, unit: "" };
}

function grade2() {
  const kind = ri(0, 3);
  if (kind === 0) { const a = ri(2, 9), b = ri(2, 9); return { text: `${a} × ${b} = ?`, answer: a * b, unit: "" }; }
  if (kind === 1) {
    const startH = ri(6, 10), startM = pick([0, 10, 15, 20, 30, 40, 45, 50]);
    const diff = pick([15, 20, 25, 30, 35, 40, 45, 50]);
    const endTotal = startH * 60 + startM + diff;
    const endH = Math.floor(endTotal / 60), endM = endTotal % 60;
    return { text: `時刻の計算：午前${startH}時${startM}分から午前${endH}時${endM}分まで何分間ですか`, answer: diff, unit: "分" };
  }
  if (kind === 2) { const m = ri(1, 9), cm = ri(5, 95); return { text: `${m}m${cm}cm は何cmですか`, answer: m * 100 + cm, unit: "cm" }; }
  const a = ri(120, 899), b = ri(50, 400);
  return Math.random() < 0.5
    ? { text: `${a} + ${b} = ?`, answer: a + b, unit: "" }
    : { text: `${a + b} - ${b} = ?`, answer: a, unit: "" };
}

function grade3() {
  const kind = ri(0, 3);
  if (kind === 0) {
    const b = ri(3, 9), q = ri(3, 12), r = ri(1, b - 1);
    return { text: `あまりのあるわり算：${b * q + r} ÷ ${b} の商（答えの整数部分）は？`, answer: q, unit: "" };
  }
  if (kind === 1) { const a = ri(12, 49), b = ri(2, 9); return { text: `${a} × ${b} = ?`, answer: a * b, unit: "" }; }
  if (kind === 2) {
    const den = pick([2, 3, 4, 5, 6, 8]), num = ri(1, den - 1), whole = den * ri(2, 9);
    return { text: `${whole} の ${num}/${den} はいくつですか`, answer: (whole / den) * num, unit: "" };
  }
  const a = round2(ri(11, 99) / 10), b = round2(ri(11, 99) / 10);
  return { text: `${a} + ${b} = ?`, answer: round2(a + b), unit: "" };
}

function grade4() {
  const kind = ri(0, 3);
  if (kind === 0) { const a = ri(21, 89), b = ri(12, 49); return { text: `${a} × ${b} = ?`, answer: a * b, unit: "" }; }
  if (kind === 1) { const a = round2(ri(12, 99) / 10), b = ri(2, 9); return { text: `${a} × ${b} = ?`, answer: round2(a * b), unit: "" }; }
  if (kind === 2) { const w = ri(4, 25), h = ri(3, 20); return { text: `たて${h}cm、横${w}cmの長方形の面積は何cm²ですか`, answer: w * h, unit: "cm²" }; }
  const b = ri(3, 9), q = ri(21, 99);
  return { text: `${b * q} ÷ ${b} = ?`, answer: q, unit: "" };
}

function grade5() {
  const kind = ri(0, 3);
  if (kind === 0) {
    const nums = Array.from({ length: 4 }, () => ri(5, 40));
    const avg = nums.reduce((s, n) => s + n, 0) / 4;
    if (Number.isInteger(avg)) return { text: `${nums.join("、")} の平均はいくつですか`, answer: avg, unit: "" };
    const base = ri(8, 30);
    const set = [base - 2, base + 2, base - 4, base + 4];
    return { text: `${set.join("、")} の平均はいくつですか`, answer: base, unit: "" };
  }
  if (kind === 1) {
    const pct = pick([10, 20, 25, 30, 40, 50, 60, 75, 80]);
    const whole = pick([200, 400, 500, 800, 1000, 1200, 2000]);
    return { text: `${whole}円の ${pct}% は何円ですか`, answer: (whole * pct) / 100, unit: "円" };
  }
  if (kind === 2) { const base = ri(4, 30) * 2, h = ri(3, 20); return { text: `底辺${base}cm、高さ${h}cmの三角形の面積は何cm²ですか`, answer: (base * h) / 2, unit: "cm²" }; }
  const b = pick([2, 4, 5, 8, 10, 20, 25]), q = round2(ri(12, 99) / 10);
  return { text: `${round2(b * q)} ÷ ${b} = ?`, answer: q, unit: "" };
}

function grade6() {
  const kind = ri(0, 3);
  if (kind === 0) {
    const ms = pick([5, 10, 15, 20, 25]);
    return { text: `速さ（単位の変換）：秒速${ms}mは時速何kmですか`, answer: round2(ms * 3.6), unit: "km" };
  }
  if (kind === 1) {
    const a = ri(2, 9), b = ri(2, 9), k = ri(2, 12);
    return { text: `${a} : ${b} = ${a * k} : □　□に入る数は？`, answer: b * k, unit: "" };
  }
  if (kind === 2) {
    const speed = pick([40, 50, 60, 80]), hours = pick([1.5, 2, 2.5, 3, 4]);
    return { text: `時速${speed}kmで ${hours}時間進むと何km進みますか`, answer: speed * hours, unit: "km" };
  }
  const r = ri(2, 15);
  return { text: `半径${r}cmの円の円周は何cmですか（円周率は3.14）`, answer: round2(2 * r * 3.14), unit: "cm" };
}

const GENERATORS = [grade1, grade2, grade3, grade4, grade5, grade6];

function generateQuestion(grade) {
  const q = GENERATORS[grade - 1]();
  return { grade, text: q.text, answer: q.answer, unit: q.unit };
}

// 小1〜小6 × 各perGrade問を生成する（通常5問=全30問、ショート2問=全12問）
function generateMatch(perGrade = 5) {
  const questions = [];
  for (let grade = 1; grade <= 6; grade++) {
    for (let i = 0; i < perGrade; i++) questions.push(generateQuestion(grade));
  }
  return questions;
}

function timeLimitForGrade(grade, short = false) {
  if (short) return grade <= 3 ? 20 : 30;
  return grade <= 3 ? 30 : 45;
}

// 正解時のポイント：基礎10点＋速さボーナス最大20点、学年倍率をかける
function pointsFor(grade, remainingRatio) {
  const ratio = Math.max(0, Math.min(1, remainingRatio));
  return Math.round((10 + ratio * 20) * grade);
}

function isCorrect(given, answer) {
  if (given === null || given === undefined || given === "") return false;
  const n = Number(given);
  if (!Number.isFinite(n)) return false;
  return Math.abs(n - answer) < 0.001;
}


// 算数バトル オンライン
// Worker: ルーティングと部屋作成/参加API
// Durable Object (Room): 1部屋分の状態を保持し、問題・締切・判定・ポイント・決戦を
// サーバー側で確定して両クライアントへWebSocketで同期する。



const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // 紛らわしい文字を除外
const ROOM_TTL_MS = 2 * 60 * 60 * 1000; // 部屋の有効期限：2時間
const REVEAL_MS = 2200; // 正解発表の表示時間
const EVOLUTION_MS = 3000; // 進化フェーズの表示時間

function makeCode() {
  let code = "";
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  for (const b of buf) code += CODE_CHARS[b % CODE_CHARS.length];
  return code;
}

function makeToken() {
  const buf = new Uint8Array(18);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function sanitizeName(name) {
  const n = String(name ?? "").trim().slice(0, 12);
  return n || "プレイヤー";
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/rooms" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const code = makeCode();
      const token = makeToken();
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      const res = await stub.fetch("https://room/init", {
        method: "POST",
        body: JSON.stringify({ code, name: sanitizeName(body.name), token, short: body.short === true }),
      });
      if (!res.ok) return json({ error: "部屋を作れませんでした。もう一度お試しください。" }, 500);
      return json({ code, token, slot: 0 });
    }

    const joinMatch = url.pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{6})\/join$/);
    if (joinMatch && request.method === "POST") {
      const code = joinMatch[1].toUpperCase();
      const body = await request.json().catch(() => ({}));
      const token = makeToken();
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      const res = await stub.fetch("https://room/join", {
        method: "POST",
        body: JSON.stringify({ name: sanitizeName(body.name), token }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return json({ error: data.error || "部屋に入れませんでした。" }, res.status);
      return json({ code, token, slot: data.slot });
    }

    if (url.pathname === "/ws") {
      const code = (url.searchParams.get("room") || "").toUpperCase();
      const token = url.searchParams.get("token") || "";
      if (!/^[A-Z0-9]{6}$/.test(code) || !token) {
        return json({ error: "接続情報が正しくありません。" }, 400);
      }
      const stub = env.ROOMS.get(env.ROOMS.idFromName(code));
      return stub.fetch(request);
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ error: "見つかりませんでした。" }, 404);
    }

    // 静的ファイル（public/）は assets バインディングが配信する。
    // ここに来た場合はトップページへ戻す。
    return serveStatic(url.pathname);
  },
};

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.state = null; // 部屋の状態。未初期化なら null
    this.sockets = new Map(); // slot -> WebSocket
    this.timers = new Set();
  }

  async load() {
    if (this.state === null) {
      this.state = (await this.ctx.storage.get("state")) || null;
    }
    return this.state;
  }

  async save() {
    if (this.state) await this.ctx.storage.put("state", this.state);
  }

  later(ms, fn) {
    const id = setTimeout(() => {
      this.timers.delete(id);
      Promise.resolve(fn()).catch(() => {});
    }, ms);
    this.timers.add(id);
    return id;
  }

  clearTimers() {
    for (const id of this.timers) clearTimeout(id);
    this.timers.clear();
  }

  isExpired() {
    return this.state && Date.now() - this.state.createdAt > ROOM_TTL_MS;
  }

  async fetch(request) {
    const url = new URL(request.url);
    await this.load();

    if (url.pathname === "/init" && request.method === "POST") {
      const { code, name, token, short } = await request.json();
      if (this.state && !this.isExpired()) {
        return json({ error: "その部屋コードは使用中です。" }, 409);
      }
      this.state = {
        code,
        createdAt: Date.now(),
        phase: "lobby", // lobby | question | reveal | evolution | battle | finished
        players: [newPlayer(name, token), null],
        questions: [],
        short: short === true,
        perGrade: short === true ? 2 : 5,
        qIndex: -1,
        deadline: 0,
        answers: [null, null], // { value, at }
        rematch: [false, false],
        battle: null,
      };
      await this.save();
      await this.ctx.storage.setAlarm(Date.now() + ROOM_TTL_MS);
      return json({ ok: true });
    }

    if (url.pathname === "/join" && request.method === "POST") {
      if (!this.state) return json({ error: "その部屋コードの部屋は見つかりませんでした。コードを確認してください。" }, 404);
      if (this.isExpired()) return json({ error: "この部屋は期限切れです。新しい部屋を作ってください。" }, 410);
      if (this.state.phase !== "lobby") return json({ error: "この部屋はすでに試合が始まっています。" }, 409);
      if (this.state.players[1]) return json({ error: "この部屋は満員です（2人まで）。" }, 409);
      const { name, token } = await request.json();
      this.state.players[1] = newPlayer(name, token);
      await this.save();
      this.broadcastState();
      return json({ slot: 1 });
    }

    if (url.pathname === "/ws") {
      if (request.headers.get("upgrade") !== "websocket") {
        return json({ error: "WebSocket接続が必要です。" }, 426);
      }
      if (!this.state) return json({ error: "その部屋コードの部屋は見つかりませんでした。" }, 404);
      if (this.isExpired()) return json({ error: "この部屋は期限切れです。新しい部屋を作ってください。" }, 410);
      const token = url.searchParams.get("token") || "";
      const slot = this.state.players.findIndex((p) => p && p.token === token);
      if (slot === -1) return json({ error: "この部屋の参加者として確認できませんでした。" }, 403);

      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();
      const old = this.sockets.get(slot);
      if (old) { try { old.close(4000, "replaced"); } catch {} }
      this.sockets.set(slot, server);
      this.state.players[slot].connected = true;
      await this.save();

      server.addEventListener("message", (event) => {
        this.onMessage(slot, event.data).catch(() => {});
      });
      const onClose = async () => {
        if (this.sockets.get(slot) === server) {
          this.sockets.delete(slot);
          if (this.state?.players[slot]) {
            this.state.players[slot].connected = false;
            await this.save();
            this.broadcastState();
          }
        }
      };
      server.addEventListener("close", onClose);
      server.addEventListener("error", onClose);

      this.send(slot, { type: "welcome", slot, serverNow: Date.now() });
      this.sendState(slot);
      this.broadcastState();
      return new Response(null, { status: 101, webSocket: client });
    }

    return json({ error: "見つかりませんでした。" }, 404);
  }

  async alarm() {
    // 部屋の期限切れ：状態を消して接続を閉じる
    this.clearTimers();
    for (const ws of this.sockets.values()) {
      try { ws.close(4001, "expired"); } catch {}
    }
    this.sockets.clear();
    this.state = null;
    await this.ctx.storage.deleteAll();
  }

  send(slot, msg) {
    const ws = this.sockets.get(slot);
    if (ws) { try { ws.send(JSON.stringify(msg)); } catch {} }
  }

  broadcast(msg) {
    for (const slot of this.sockets.keys()) this.send(slot, msg);
  }

  publicPlayers() {
    return this.state.players.map((p) =>
      p
        ? {
            name: p.name,
            connected: p.connected,
            ready: p.ready,
            score: p.score,
            streak: p.streak,
            specials: p.specials,
            correctCount: p.correctCount,
            answered: this.state.answers[this.state.players.indexOf(p)] !== null,
          }
        : null
    );
  }

  stateMessage() {
    const s = this.state;
    const msg = {
      type: "state",
      serverNow: Date.now(),
      code: s.code,
      phase: s.phase,
      players: this.publicPlayers(),
      qIndex: s.qIndex,
      totalQuestions: (s.perGrade || 5) * 6,
      perGrade: s.perGrade || 5,
      short: s.short === true,
      rematch: s.rematch,
    };
    if ((s.phase === "question" || s.phase === "reveal") && s.qIndex >= 0) {
      const q = s.questions[s.qIndex];
      msg.question = {
        index: s.qIndex,
        grade: q.grade,
        numberInGrade: (s.qIndex % (s.perGrade || 5)) + 1,
        text: q.text,
        unit: q.unit,
        timeLimit: timeLimitForGrade(q.grade, s.short),
        deadline: s.deadline,
        multiplier: q.grade,
      };
    }
    if (s.phase === "evolution") {
      msg.evolutionGrade = s.questions[s.qIndex]?.grade || Math.floor(s.qIndex / (s.perGrade || 5)) + 1; // これから進む学年
    }
    if ((s.phase === "battle" || s.phase === "finished") && s.battle) {
      msg.battle = s.battle;
    }
    return msg;
  }

  sendState(slot) {
    if (this.state) this.send(slot, this.stateMessage());
  }

  broadcastState() {
    if (this.state) this.broadcast(this.stateMessage());
  }

  async onMessage(slot, raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch { return; }
    const s = this.state;
    if (!s || !s.players[slot]) return;

    if (msg.type === "ready" && s.phase === "lobby") {
      s.players[slot].ready = Boolean(msg.ready);
      await this.save();
      this.broadcastState();
      return;
    }

    if (msg.type === "start" && s.phase === "lobby") {
      if (slot !== 0) return this.send(slot, { type: "error", message: "試合を開始できるのは部屋を作った人だけです。" });
      if (!s.players[1]) return this.send(slot, { type: "error", message: "相手がまだ入っていません。" });
      if (!s.players[0].ready || !s.players[1].ready) {
        return this.send(slot, { type: "error", message: "2人とも「じゅんびOK」になってから開始できます。" });
      }
      await this.startMatch();
      return;
    }

    if (msg.type === "answer" && s.phase === "question") {
      if (s.answers[slot] !== null) return; // 最初の回答だけ有効
      if (Date.now() > s.deadline) return; // 締切後は無効
      s.answers[slot] = { value: msg.value, at: Date.now() };
      await this.save();
      this.broadcastState();
      if (s.answers[0] && s.answers[1]) await this.resolveQuestion();
      return;
    }

    if (msg.type === "rematch" && s.phase === "finished") {
      s.rematch[slot] = true;
      await this.save();
      this.broadcastState();
      if (s.rematch[0] && s.rematch[1]) {
        this.clearTimers();
        s.phase = "lobby";
        s.questions = [];
        s.qIndex = -1;
        s.answers = [null, null];
        s.rematch = [false, false];
        s.battle = null;
        for (const p of s.players) if (p) resetPlayerStats(p);
        await this.save();
        this.broadcastState();
      }
      return;
    }
  }

  async startMatch() {
    const s = this.state;
    this.clearTimers();
    s.questions = generateMatch(s.perGrade || 5);
    s.qIndex = -1;
    s.battle = null;
    s.rematch = [false, false];
    for (const p of s.players) if (p) resetPlayerStats(p);
    await this.nextQuestion();
  }

  async nextQuestion() {
    const s = this.state;
    s.qIndex += 1;
    if (s.qIndex >= (s.perGrade || 5) * 6) return this.startBattle();
    const q = s.questions[s.qIndex];
    // 学年の変わり目（小1の前を除く）は進化フェーズを挟む
    if (s.qIndex > 0 && s.qIndex % (s.perGrade || 5) === 0) {
      s.phase = "evolution";
      s.answers = [null, null];
      await this.save();
      this.broadcastState();
      this.later(EVOLUTION_MS, async () => {
        s.phase = "question";
        s.deadline = Date.now() + timeLimitForGrade(q.grade, s.short) * 1000;
        await this.save();
        this.broadcastState();
        this.scheduleDeadline();
      });
      return;
    }
    s.phase = "question";
    s.answers = [null, null];
    s.deadline = Date.now() + timeLimitForGrade(q.grade, s.short) * 1000;
    await this.save();
    this.broadcastState();
    this.scheduleDeadline();
  }

  scheduleDeadline() {
    const wait = Math.max(0, this.state.deadline - Date.now()) + 50;
    this.later(wait, async () => {
      if (this.state?.phase === "question") await this.resolveQuestion();
    });
  }

  async resolveQuestion() {
    const s = this.state;
    if (s.phase !== "question") return;
    this.clearTimers();
    const q = s.questions[s.qIndex];
    const limitMs = timeLimitForGrade(q.grade, s.short) * 1000;
    const results = s.players.map((p, slot) => {
      const ans = s.answers[slot];
      const correct = ans !== null && isCorrect(ans.value, q.answer);
      let gained = 0;
      let specialGained = false;
      if (correct) {
        const remainingRatio = (s.deadline - ans.at) / limitMs;
        gained = pointsFor(q.grade, remainingRatio);
        p.score += gained;
        p.correctCount += 1;
        p.streak += 1;
        if (p.streak % 3 === 0) { p.specials += 1; specialGained = true; }
      } else {
        p.streak = 0;
      }
      return {
        answered: ans !== null,
        value: ans ? ans.value : null,
        correct,
        gained,
        seconds: ans ? Math.round(((ans.at - (s.deadline - limitMs)) / 1000) * 10) / 10 : null,
        specialGained,
      };
    });
    s.phase = "reveal";
    await this.save();
    this.broadcast({
      type: "result",
      serverNow: Date.now(),
      qIndex: s.qIndex,
      perGrade: s.perGrade || 5,
      correctAnswer: q.answer,
      unit: q.unit,
      results,
      players: this.publicPlayers(),
    });
    this.later(REVEAL_MS, () => this.nextQuestion());
  }

  async startBattle() {
    const s = this.state;
    this.clearTimers();
    s.phase = "battle";
    s.battle = simulateBattle(s.players);
    await this.save();
    this.broadcastState();
    // クライアントの演出が終わる頃に finished へ移し、再戦を受け付ける
    const animMs = 1200 + s.battle.log.length * 1100;
    this.later(animMs, async () => {
      if (this.state?.phase === "battle") {
        this.state.phase = "finished";
        await this.save();
        this.broadcastState();
      }
    });
  }
}

function newPlayer(name, token) {
  return {
    name,
    token,
    connected: false,
    ready: false,
    score: 0,
    streak: 0,
    specials: 0,
    correctCount: 0,
  };
}

function resetPlayerStats(p) {
  p.ready = false;
  p.score = 0;
  p.streak = 0;
  p.specials = 0;
  p.correctCount = 0;
}

// 決戦シミュレーション（サーバーで確定し、ログを両画面へ送る）
// 基本は育成ポイントが高い方が有利。必殺技と回避で逆転も起こる。
function simulateBattle(players) {
  const fighters = players.map((p) => ({
    name: p.name,
    maxHp: 300 + p.score,
    hp: 300 + p.score,
    attack: 40 + Math.round(p.score / 12),
    specials: p.specials,
    score: p.score,
  }));
  const log = [];
  let turn = fighters[0].score >= fighters[1].score ? 0 : 1;
  let guard = 0;
  while (fighters[0].hp > 0 && fighters[1].hp > 0 && guard < 60) {
    guard += 1;
    const atk = fighters[turn];
    const def = fighters[1 - turn];
    const useSpecial = atk.specials > 0 && (def.hp < atk.attack * 2.2 || Math.random() < 0.45);
    if (useSpecial) {
      atk.specials -= 1;
      const damage = Math.round(atk.attack * (1.8 + Math.random() * 0.7));
      def.hp = Math.max(0, def.hp - damage);
      log.push({ actor: turn, kind: "special", damage, hpAfter: [fighters[0].hp, fighters[1].hp] });
    } else if (Math.random() < 0.12) {
      log.push({ actor: turn, kind: "dodge", damage: 0, hpAfter: [fighters[0].hp, fighters[1].hp] });
    } else {
      const damage = Math.round(atk.attack * (0.75 + Math.random() * 0.6));
      def.hp = Math.max(0, def.hp - damage);
      log.push({ actor: turn, kind: pickMove(), damage, hpAfter: [fighters[0].hp, fighters[1].hp] });
    }
    turn = 1 - turn;
  }
  let winner;
  if (fighters[0].hp === fighters[1].hp) winner = fighters[0].score === fighters[1].score ? -1 : fighters[0].score > fighters[1].score ? 0 : 1;
  else winner = fighters[0].hp > fighters[1].hp ? 0 : 1;
  return {
    fighters: fighters.map((f) => ({ name: f.name, maxHp: f.maxHp, score: f.score })),
    log,
    winner,
  };
}

function pickMove() {
  const moves = ["たいあたり", "ずつき", "ひっかき", "ジャンプキック"];
  return moves[Math.floor(Math.random() * moves.length)];
}

