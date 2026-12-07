# Реєстр компонентів — CRM-MMMY

Склад кіта ([kit.css](./kit.css)) і вітрини ([docs/index.html](./docs/index.html)). Створено 2026-12-04 скриптом по всіх вайрфреймах з `wireframes/` за екранами з [sitemap.md](../sitemap.md). Сторінка стану рахується за свій екран: наприклад, `board-error.html` — це Дошка.

**Правило складу.** Компонент потрапляє в кіт, якщо стоїть на **двох і більше екранах** (рішення автора, урок 7). Поріг extract у три вживання не застосовуємо. Компоненти одного екрана лишаються в стилях екрана (`wireframes/_visual.css`) — список нижче.

**Імена.** Імена компонентів беремо звідси (CLAUDE.md §11). У колонці «Клас у кіті» — один API для компонента. «У вайрфреймах» — під якими назвами той самий компонент стоїть зараз. Ці назви перейменуємо, коли вайрфрейми перейдуть на кіт. Шапка і навігація мають у кіті ту саму розмітку, що у вайрфреймах.

**Значення** — лише змінні з [tokens.css](./tokens.css); іконки — [icons.css](./icons.css). Поведінка (перемикання фільтра, список з галочкою, стос сповіщень) — [kit.js](./kit.js).

## Компоненти кіта

| Компонент | Клас у кіті | У вайрфреймах | Екрани | Варіанти | Стани екрана |
|---|---|---|---|---|---|
| Навігація | `.app-nav` (`.nav-top`, `.nav-logo`, `.nav-toggle`, `.nav-items`, `.nav-bottom`, `.nav-add`, `.count`) | так само | 11: board, capture, day, inbox, praise, rewards, sources, task, theme, trophies, wishes | вузька; широка (`html.nav-wide` або обгортка `.nav-wide`) | поточний пункт; бейдж лічильника |
| Шапка | `.app-header` (`.app-header-filters`, `.today`, `.today-toggle`, `.search`) | так само | 11 (ті самі); з фільтрами — 6: board, day, inbox, praise, rewards, trophies | з фільтром груп, пошуком і дзвіником сповіщень (`.bell-btn`, Дошка); з вкладками; з назвою екрана | пошук закритий / відкритий; зони розгорнуто / згорнуто; фільтр груп: вибрано одне — «Усі» або група, картки й рядки інших груп ховаються |
| Шапка і підвал першого запуску | `.fr-top`, `.fr-brand`, `.fr-foot` | так само | шапка — 5: onboarding, signup, login, connect, mood; підвал — 2: signup, login | з кроком «Крок 1 з 3»; з посиланням «Увійти» | — |
| Логотип | `.logo-mark` | `img.logo-mark` (у кольорі), `span.logo-mark` «CM» (у сірому) | 16 — усі | у навігації; у шапці першого запуску (менший) | — |
| Іконка | `.icon` + `.icon-<файл>` (`.icon-sm`, `.icon-lg`) | інлайн `svg.ico` (сірі), маска `--ico` у псевдоелементі (кольорові) | 9: capture, inbox, praise, rewards, sources, task, theme, trophies, wishes; у кольорі — усюди через маску | 16 / 20 / 24 px | — |
| Текст | `.muted`, `.hint`, `.lead`, `.note` | так само | muted — 15, hint — 10, note — 6, lead — 4 | — | — |
| Кнопка | `.btn`, `.btn.primary`, `.btn.ghost`, `.btn.btn-icon`; розміри `.btn-sm`, `.btn-lg`, `.btn-block` | `a.btn`, `a.btn.primary`, `button.primary`, `button` без класу, `.btn-block`, `.card .btn`; лише іконка — `.tw-play`, `.toast-close` | 16 — усі | головна (одна на екрані); контурна; текстова («Скасувати»); лише іконка; з іконкою перед текстом; розміри 28 / 36 / 48 px і на всю ширину | наведення, натиснуто, фокус з клавіатури, недоступна, завантаження (спінер) — рішення автора 2026-12-04, раніше за урок 9 |
| Чип і вкладки | `.chip`, `.tabs`, `.tabs.tabs-sm` | `.chip` (фільтр груп), `.toy-tabs .chip` (графік), `.mot-tabs a.btn` (Мотивація) | чип — 6: board, capture, day, inbox, theme, wishes; вкладки — 3: praise, rewards, trophies | фільтр з іконкою групи; вкладки; малі вкладки на плитці | вибраний: `aria-pressed` / `aria-selected` / `aria-current`; перемикання фільтра — чорне тло пружно переїжджає на вибраний чип (`.has-indicator`, `.chip-indicator`), іконка підстрибує |
| Тег | `.tag`, `.tag[data-group]`, `.tag-group` | `.tag`, `.tag.tag-group` (картка), `.tag[data-group]` (таблиця) | 8: board, day, mood, praise, rewards, task, theme, wishes | на плитці; залитий кольором групи; на залитій картці (білий) | — |
| XP | `.xp` | так само | 4: board, day, mood, task | на картці (приглушений) | — |
| Картка | `.card`, `.card[data-group]`, `.card-title` (назва + XP, з 2026-12-07; `.card-head` — старий), `.meta`, `.tag-prio`, `.card-status` | `.card`, `.card-top` (сірий, старий), `.ph-card` | 9: board, day, inbox, mood, praise, rewards, theme, trophies, wishes | світла (нагорода, похвала); картка задачі, залита кольором групи, не ширша за `--card-max-width` | позначки: чекає апрув, синхронізую, очікує відправки, закрито сьогодні |
| Зона | `.zone`, `.zone-head`, `.incoming-head`, `.zone-<назва>`, `.zone.zone-state` | `.zone`, `.zone-state`, `.zone-head`, `.incoming-head` (Дошка, Групи і джерела) | 11 (усі екрани з навігацією); панель стану — 8: capture, inbox, praise, rewards, sources, task, theme, wishes | Вхідне, Таймер, Сьогодні, Панель приладів, Зроблено, Час XP і похвали, Сповіщення за сьогодні | порожньо («Сьогодні», джерела), помилка |
| Ключове число | `.stat`, `.stat-num`, `.stat-label` | так само | 2: board, day | — | — |
| Плитки чисел | `.stats` | так само (`.stats-2` — дві в ряд) | 3: board, day, rewards | на жовтій і на оливковій зоні | — |
| Смуга XP | `.seg` (`.s1…s5`, `.dark`, `.mid`, `.rest`) | так само | 3: board, day, rewards | частки груп; тони жовтого | залишок «у плані ще» |
| Стан джерел | `.sync-pairs`, `.sync-pair` | так само | 2: board, sources | — | підключено, помилка, відключено, очікує |
| Чекліст | `.checklist` | `.tw-list .tw-check` (Дошка), `.list` з чекбоксами (Задача) | 2: board, task | — | пункт виконано |
| Поле і форма | `.form`, `.field`, `fieldset.field`, `.hint`, `.field-error` | `.form`, `.field`, `.hint`, `.has-error`, `.auth .field .error-text` | поле — 10: capture, connect, inbox, login, praise, rewards, signup, sources, theme, wishes; набір варіантів — 7 | текст, вибір, вибір з варіантів (radio), велике поле | помилка поля (`.has-error`); вибір відкриває список з галочкою (`.dropdown`, kit.js): галочка перевертається, меню виринає, пункти — по черзі |
| Помилка | `.alert` | `.error-text` (застосунок), `.alert` (перший запуск) | error-text — 9: capture, inbox, praise, rewards, signup, sources, theme, trophies, wishes; alert — 4: connect, login, mood, signup | — | — |
| Цитата | `.quote` | `blockquote` без класу | 4: capture, day, inbox, praise | на плитці; на жовтій і оливковій зоні | — |
| Таблиця | `.table` | `table` без класу, `.notes-table` | 3: day, sources, theme | рядки-плитки; рядки з межею в зоні | — |
| Прогрес і кроки | `progress.progress`, `.progress.is-thin`, `.steps` | `progress.mot-progress`, `.fr-progress > span`, `.steps` | прогрес — 4: rewards, trophies, connect, onboarding; кроки — 2: connect, task | XP до нагороди; тонка смуга першого запуску | крок пройдено / поточний / наступний |
| Розділювач «або» | `.or` | так само | 2: login, signup | — | — |
| Заглушки завантаження | `.placeholder` + `.ph-line`, `.ph-card`, `.ph-button`, `.ph-field`, `.ph-preview`, `.ph-chip`, `.ph-logo`, `.ph-mark`; `.spinner` | так само | 12: board, capture, connect, day, inbox, onboarding, praise, rewards, sources, task, theme, trophies; спінер — 3: connect, login, signup | рядок, картка, кнопка, поле, прев'ю, чип, лого, знак | стан «завантаження» кожного екрана |
| Сповіщення | `.toasts`, `.toast[data-kind]`, `.notes-table .note-row` | так само | 2: board (плашки), day («Сповіщення за сьогодні») | апрув, ачівка, нова задача, без відмітки, чекає понад 4 год, XP | нове (крапка); стос (`.is-stack`, kit.js): прилітають згори, позаду визирають ще два, наведення розгортає, свайп убік або «×» прибирає; шапка `.toasts-head` (лічильник `.toasts-badge`, `.toasts-clear`), порожньо — `.toasts-empty` |

## Разове: компонент одного екрана

Екрани групи «Задачі» і Підсумок дня вже на кіті: стилі їхніх разових блоків лежать у `design-system/kit.css` — розділ 13 (Дошка, Підсумок дня) і розділ 14 «Разове» (Задача, Швидке додавання), лише на змінних з `tokens.css`.
- **Дошка (у кіті, розділ 13):** таймер-віджет, колонка канбана, графік «Робочий час», банер джерела, снекбар «Скасувати», підсвітка за якорем, плейсхолдер ілюстрації.
- **Задача (у кіті, «Разове»):** кільце таймера `.ring` (`.r0` — ще не запущено).
- **Швидке додавання (у кіті, «Разове»):** варіанти XP `.xp-opt` (вибраний — чорний), хвиля голосу `.placeholder.ph-wave`.

Ще не в кіті — лишаються в `wireframes/_visual.css` чи `_frame.css`, поки їхню групу не переведено:
- **Настрій дня:** вибір настрою, план під настрій.
- **Онбординг:** крапки кроків, ілюстрація.
- **Підключення джерел:** майстер, переваги, картка джерела, статус-пілюля, вибір дошки, кроки «як додати бота», рядок копіювання, очікування, рядок групи.
- **Можливі задачі:** список повідомлень і деталь, перемикач рішення.
- **Ачівки:** календар-стрік.
- **Мої бажання:** рядок бажання.

## Не компонент: каркас

Каркас вайрфреймів лежить у `wireframes/_frame.css` і в кіт не входить:
- рамка `.device` і сітка екрана `.app-body`, `.app-main`;
- сітки `.split*`, `.row`, `.list`, `.gap-top`, `.mot-grid`;
- рамка першого запуску `.first-run`, `.fr-main`;
- рядок станів над рамкою `.state-nav`, `.flow-next`;
- анотації `.zone-label`, `.wf-tbd`.

`.visually-hidden` — службовий клас, він є і в каркасі, і в кіті.

**Додано 2026-12-07 (Дошка):** `.col-add` — «+ Задача» внизу колонки; `.col-older` — згорнуті «Раніше · N» в колонці «Апрув»; `.tw-run` — великий час і ▶ у таймері; `.tag-prio` — позначка високого пріоритету.

**Додано 2026-12-07 (перевірка кіту за Mobbin):** `.chip-count` — лічильник у чипі окремою пігулкою; `.checklist-head` і `.checklist-add` — «N з M» зі смугою і «Додати пункт»; власні кола 20 px для чекбокса й перемикача (`--check-size`, `--check-mark`); `.field-pw` / `.field-reveal` — «Показати / Сховати» в полі пароля (додає `Kit.reveal`); `.logo-google`; `.snackbar` і `Kit.snack` — спільні в кіті («Очистити все» з «Скасувати»); стани картки `:hover` / `.is-hover`, фокус `:has(:focus-visible)` / `.is-focus`, `.is-dragging`.
