Формат ключа: `екран.зона.елемент` латиницею — екран з імені файлу в sitemap.md (`board`, `task`…; `common` — текст, однаковий на всіх екранах; для сторінки, якої немає в sitemap.md, — ім'я її файлу, напр. `board-login`), зона — латинська назва зони екрана, елемент — `title_` / `btn_` / `label_` / `msg_` + транслітерація перших слів рядка. Ключ не змінюється, навіть коли змінюється текст рядка.

# Мікрокопі — інвентар тексту інтерфейсу

Зібрано 1054 рядків з усіх `wireframes/*.html` (99 сторінок) і з `wireframes/_frame.js` (текст панелі приладів і таймера, якого немає в HTML). Поки що це **інвентар**: нічого не переписано. Він стане джерелом правди для всього тексту продукту (CLAUDE.md §11: ключі тексту — тут).

## Як читати

- **Що зібрано:** текст усередині продукту (рамка `.device`): видимий текст, приховані заголовки для читачів екрана, `aria-label` кнопок-іконок і значення полів. **Не зібрано** службові рядки вайрфрейму поза продуктом: рядок станів, «Далі за flow», підписи зон «Зона N · …», HTML-коментарі.
- **Однаковий рядок** на базовій сторінці екрана, у його станах і на сторінках станів з flows — один рядок таблиці; у колонці «екран» — де він трапляється. Сторінки станів з flows (їх немає в sitemap.md) мають власний ключ лише для тексту, якого немає на базовому екрані.
- **Зони:** `header` — шапка екрана (фільтри, вкладки), `kanban` — колонки Дошки, `state` — зона стану на сторінках станів з flows; решта — зони екрана (`incoming`, `today`, `timer`, `dashboard`, `todo`, `materials`, `voice`, `fields`, `messages`, `done`, `time`, `wrap`, `wallet`, `list`, `new`, `achievements`, `wall`, `feed`, `trello`, `telegram`, `groups`, `categories`, `catalog`, `mylist`, `moods`, `editor`, `preview`).
- **Тип рядка:** заголовок · кнопка (кнопки, посилання, чипи, пункти навігації) · підпис поля (підписи полів і колонок, підказки, мітки, теги, значення) · повідомлення стану (абзаци, пункти списків, тексти помилок, порожніх станів і підтверджень).
- **Шаблони** з даними в `{фігурних дужках}` — рядки, які JS складає з даних.

## Позначки

Нічого не переписано — лише позначено. Кількість рядків з позначкою:

| Позначка | Що означає | Рядків |
|---|---|---|
| `назва: …` | той самий предмет має різні назви на різних екранах | 100 |
| `дія: …` | та сама дія — різні назви кнопок | 67 |
| `тон: оклик` | AI-кліше, бадьорий тон, зайві оклики, емодзі | 2 |
| `система` | канцелярит і мова системи: статуси й підписи, як їх пише бекенд, внутрішні ключі | 19 |
| `заглушка` | текст-заглушка: позначки `[?]`, `N`, сірі блоки-плейсхолдери, «колір 1» | 74 |

**Групи «назва»** (той самий предмет):

- `назва: можливі-задачі` — «Можливі задачі» / «Вхідне з Telegram» / «повідомлення чекають розбору»
- `назва: нагороди-бажання` — «нагорода» і «бажання» — той самий пункт списку («Мої нагороди» / «Мої бажання» / «Додати нагороду з каталогу бажань»)
- `назва: апрув` — «апрув» / «approve» / «Approved»
- `назва: підсумок-дня` — «День» у навігації / «Підсумок дня» на екрані
- `назва: настрої` — назви настроїв різні: «Заряджений · Нормально · Втомлений · Поганий» (Дошка) / «Бадьорий · Спокійний · Мало сил» (Кольори і теми) / «Заряджений · Спокійний · Мʼякий» (пресети)
- `назва: піца` — той самий варіант каталогу: «Піца на вечір» / «Піца ввечері»
- `назва: стрік` — «стрік» / «N днів поспіль»
- `назва: мотивація` — розділ «Мотивація» в навігації і «Ачівки і Стіна пошани» у вкладках — різні рівні, але слово «Мотивація» більше ніде не з'являється

**Групи «дія»** (та сама дія):

- `дія: на-дошку` — «Відкрити на дошці» / «Далі — до дошки» / «До дошки» / «Заробити відзнаку — до дошки» / «На дошку» / «Назад на дошку»
- `дія: в-роботу` — «В роботу» / «Перемістити «Банер для email-розсилки» в In Progress»
- `дія: в-рев'ю` — «Здати в In Review» / «Передати в In Review»
- `дія: текстом` — «Ввести текстом» / «Вписати текстом» / «Зберегти як текст»
- `дія: ще-раз` — «Диктувати ще раз» / «Слухати ще раз» / «Спробувати ще»
- `дія: каталог` — «Вибрати з каталогу бажань» / «Відкрити каталог бажань»
- `дія: ціна` — «Змінити ціну або додати проміжну» / «Нагорода надто далеко? Змінити»
- `дія: зберегти-список` — «Зберегти бажання · 4» / «Зберегти список»
- `дія: trello-знову` — «Перевірити підключення Trello» / «Підключити Trello» / «Підключити Trello знову»
- `дія: розібрати` — «Розібрати 3» / «Розібрати 4» / «Розібрати зараз»
- `дія: відхилені` — «Відхилені · 5» / «Переглянути відхилені · 5»
- `дія: назад` — «Назад» / «Назад без змін» / «Назад до нагород»

Чого **не знайдено**: «Ой, щось пішло не так», «Вітаємо!», емодзі, кнопок капсом, «здійснити дію». Оклики є у двох наших рядках («Approved! +30 XP», «…смачної кави!»); «Макет — вогонь» — цитата похвали, її не чіпаємо. «Мова системи» — передусім англійські статуси Kanban (Tasks · In Progress · In Review · Approved) поруч з українським текстом і внутрішні ключі настроїв `up` · `calm` · `low`, видимі на екрані «Кольори і теми».

## Рядки із зовнішніх систем і даних

Колонка «звідки» показує 344 рядків, які **продукт не пише**: назви задач і пункти чеклістів з Trello й Telegram, цитати з чату й похвали, назви груп, які задає користувач (Genesis, Monolead), назви з Trello і Figma, час, дати, числа, введені користувачем значення. Їх не переписуємо. **Змішаний** рядок — наш підпис з даними всередині: підпис можна міняти, дані — ні.

## Таблиця

**Колонки «було» і «стало»** (2026-11-30): текст Дошки (`board.html`, головний екран за sitemap.md) і всіх її станів переписано за [voice.md](./voice.md). «рядок» — поточний текст; «було» — текст з інвентаря; «стало» — новий текст або «без змін». Для інших екранів обидві колонки поки порожні. Ключі не змінювались. Колонка «позначки» описує текст «було».

| ключ | екран | зона | рядок | було | стало | тип рядка | звідки | позначки |
|---|---|---|---|---|---|---|---|---|
| `common.header.msg_vivtorok_17_lystopada` | усі екрани (99 стор.) | header | Вівторок, 17 листопада |  |  | повідомлення стану | дані: дата |  |
| `common.nav.btn_cm_crm_mmmy` | усі екрани (99 стор.) | nav | CM CRM-MMMY | CM CRM-MMMY | без змін | кнопка | наш |  |
| `common.nav.btn_zhornuty` | усі екрани (99 стор.) | nav | Згорнути | Згорнути | без змін | кнопка | наш |  |
| `common.nav.btn_dodaty` | усі екрани (99 стор.) | nav | Додати | Додати | без змін | кнопка | наш |  |
| `common.nav.btn_doshka` | усі екрани (99 стор.) | nav | Дошка | Дошка | без змін | кнопка | наш |  |
| `common.nav.label_n` | усі екрани (99 стор.) | nav | N *(лічильник: число з даних)* | N | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `common.nav.btn_mozhlyvi_zadachi` | усі екрани (99 стор.) | nav | Можливі задачі | Можливі задачі | без змін | кнопка | наш | назва: можливі-задачі |
| `common.nav.btn_den` | усі екрани (99 стор.) | nav | Підсумок дня | День | Підсумок дня *(поки лише на сторінках Дошки)* | кнопка | наш | назва: підсумок-дня |
| `common.nav.label_n_xp` | усі екрани (97 стор.) | nav | N XP *(лічильник: число з даних)* | N XP | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `common.nav.btn_motyvatsiia` | усі екрани (99 стор.) | nav | Мотивація | Мотивація | без змін | кнопка | наш | назва: мотивація |
| `common.nav.btn_hrupy_i_dzherela` | усі екрани (99 стор.) | nav | Групи і джерела | Групи і джерела | без змін | кнопка | наш |  |
| `common.nav.btn_kolory_i_temy` | усі екрани (99 стор.) | nav | Кольори і теми | Кольори і теми | без змін | кнопка | наш |  |
| `board.dashboard.title_robochyi_chas_7` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | dashboard | Робочий час, 7 днів | Робочий час, 7 днів | без змін | заголовок | наш |  |
| `board.dashboard.msg_diahramy_ziavliatsia_tut` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | dashboard | Малюю діаграму… | Діаграми зʼявляться тут. | Малюю діаграму… | повідомлення стану | наш | заглушка |
| `board.dashboard.btn_tyzhden` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Тиждень | Тиждень | без змін | кнопка | наш |  |
| `board.dashboard.btn_hrupy` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Групи | Групи | без змін | кнопка | наш |  |
| `board.dashboard.btn_xp_za_dniamy` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | XP за днями | XP за днями | без змін | кнопка | наш |  |
| `board.dashboard.btn_misiatsi` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Місяці | Місяці | без змін | кнопка | наш |  |
| `board.dashboard.btn_trendy` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Тренди | Тренди | без змін | кнопка | наш |  |
| `board.dashboard.btn_statusy` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Статуси | Статуси | без змін | кнопка | наш |  |
| `board.dashboard.title_robochyi_chas_7_js` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Робочий час, 7 днів | Робочий час, 7 днів | без змін | заголовок | наш |  |
| `board.dashboard.title_xp_zadach_na` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | XP задач на Дошці | XP задач на Дошці | без змін | заголовок | наш |  |
| `board.dashboard.title_xp_za_14` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | XP за 14 днів | XP за 14 днів | без змін | заголовок | наш |  |
| `board.dashboard.title_xp_za_misiatsiamy` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | XP за місяцями | XP за місяцями | без змін | заголовок | наш |  |
| `board.dashboard.title_trendy_hrup` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | Тренди груп | Тренди груп | без змін | заголовок | наш |  |
| `board.dashboard.title_xp_za_statusamy` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | XP за статусами | XP за статусами | без змін | заголовок | наш |  |
| `board.dashboard.label_den_hod_khv` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | {день} — {год:хв} · пунктир — середнє | {день} — {год:хв} · пунктир — середнє | без змін | підпис поля | наш |  |
| `board.dashboard.label_hrupa_n_zadach` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | {група} — {N} задач, {N} XP | {група} — {N} задач, {N} XP | без змін | підпис поля | наш |  |
| `board.dashboard.label_marker_koly_n` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | маркер: {коли} — {N} XP | маркер: {коли} — {N} XP | без змін | підпис поля | наш |  |
| `board.dashboard.label_u_serednomu` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | у середньому | у середньому | без змін | підпис поля | наш |  |
| `board.dashboard.label_minimum` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | мінімум | мінімум | без змін | підпис поля | наш |  |
| `board.dashboard.label_maksymum` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | максимум | максимум | без змін | підпис поля | наш |  |
| `board.dashboard.label_misiats_n_zadach` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | {місяць} · {N} задач закрито · місяць триває (пунктир) · лінія — кількість задач | {місяць} · {N} задач закрито · місяць триває (пунктир) · лінія — кількість задач | без змін | підпис поля | наш |  |
| `board.dashboard.label_hrupa_chastka_xp` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | {група} — частка XP за 12 днів | {група} — частка XP за 12 днів | без змін | підпис поля | наш |  |
| `board.dashboard.label_n_xp_za` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | {N}% XP за 12 днів | {N}% XP за 12 днів | без змін | підпис поля | наш |  |
| `board.dashboard.label_status_genesis_n` | Дошка · усі стани (текст з wireframes/_frame.js) | dashboard | {статус} · Genesis {N} (суцільне) · Monolead {N} (штрих) | {статус} · Genesis {N} (суцільне) · Monolead {N} (штрих) | без змін | підпис поля | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.header.title_doshka` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, board-link-error, завантаження, board-login-error, board-login-sent, board-login, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | header | Дошка *(прихований заголовок)* | Дошка | без змін | заголовок | наш |  |
| `board.header.btn_usi_0` | Дошка · порожній | header | Усі · 0 | Усі · 0 | без змін | кнопка | наш |  |
| `board.header.btn_genesis_0` | Дошка · порожній | header | Genesis · 0 | Genesis · 0 | без змін | кнопка | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.header.btn_monolead_0` | Дошка · порожній | header | Monolead · 0 | Monolead · 0 | без змін | кнопка | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.header.btn_osobyste_0` | Дошка · порожній | header | Особисте · 0 | Особисте · 0 | без змін | кнопка | наш |  |
| `board.header.btn_usi_10` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | header | Усі · 10 | Усі · 10 | без змін | кнопка | наш |  |
| `board.header.btn_genesis_5_zberezhena` | Дошка · помилка | header | Genesis · 5 · збережена копія | Genesis · 5 · збережена копія | без змін | кнопка | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.header.btn_monolead_4` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | header | Monolead · 4 | Monolead · 4 | без змін | кнопка | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.header.btn_osobyste_1` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | header | Особисте · 1 | Особисте · 1 | без змін | кнопка | наш |  |
| `board.header.btn_genesis_5` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | header | Genesis · 5 | Genesis · 5 | без змін | кнопка | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.incoming.title_pidkliuchy_dzherela_i` | Дошка · порожній | incoming | Підключи джерела — і задачі зберуться самі | Підключи джерела — і задачі зберуться самі | без змін | заголовок | наш |  |
| `board.incoming.label_trello` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | Trello | Trello | без змін | підпис поля | наш |  |
| `board.incoming.msg_x` | Дошка · порожній | incoming | — | — | без змін | повідомлення стану | наш |  |
| `board.incoming.msg_trello_trello_ne` | Дошка · порожній | incoming | Trello — — Trello не підключено | Trello — — Trello не підключено | без змін | повідомлення стану | наш |  |
| `board.incoming.label_telegram` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | Telegram | Telegram | без змін | підпис поля | наш |  |
| `board.incoming.msg_telegram_bota_shche` | Дошка · порожній | incoming | Telegram — — бота ще не додано в робочий чат | Telegram — — бота ще не додано в робочий чат | без змін | повідомлення стану | наш |  |
| `board.incoming.msg_zadachi_z_doshky` | Дошка · порожній | incoming | Задачі з дошки Trello Genesis і з робочого чату Telegram з'являться тут без ручного перенесення. | Задачі з дошки Trello Genesis і з робочого чату Telegram з'являться тут без ручного перенесення. | без змін | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.incoming.btn_pidkliuchyty_trello_i` | Дошка · порожній | incoming | Підключити Trello і Telegram | Підключити Trello і Telegram | без змін | кнопка | наш |  |
| `board.incoming.title_trello_ne_vidpovidaie` | Дошка · помилка | incoming | Trello не відповідає — показано збережені задачі | Trello не відповідає — показано збережені задачі | без змін | заголовок | наш |  |
| `board.incoming.msg_07_58` | Дошка · помилка | incoming | 07:58 | 07:58 | дані — не чіпаємо | повідомлення стану | дані: час із джерела |  |
| `board.incoming.msg_trello_07_58` | Дошка · помилка | incoming | Trello 07:58 — Trello не відповідає: востаннє синхронізовано о 07:58, спроба о 09:12 | Trello 07:58 — Trello не відповідає, остання вдала синхронізація о 07:58, спроба о 09:12 | Trello 07:58 — Trello не відповідає: востаннє синхронізовано о 07:58, спроба о 09:12 | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `board.incoming.msg_09_40` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | 09:40 | 09:40 | дані — не чіпаємо | повідомлення стану | дані: час із джерела |  |
| `board.incoming.msg_telegram_09_40` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | Telegram 09:40 — бот бачить усі повідомлення робочого чату, останнє о 09:40 | Telegram 09:40 — бот бачить усі повідомлення робочого чату, останнє о 09:40 | без змін | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `board.incoming.msg_ostannia_vdala_synkhronizatsii` | Дошка · помилка | incoming | Востаннє синхронізовано сьогодні о 07:58. Нових карток і змін з дошки Genesis після цього часу тут немає. Твої зміни в CRM збережено — вони підуть у Trello, щойно зʼєднання повернеться. | Остання вдала синхронізація — сьогодні о 07:58. Нові картки і зміни з дошки Genesis можуть бути не видні. Твої зміни в CRM збережено, вони підуть у Trello, щойно зʼєднання повернеться. | Востаннє синхронізовано сьогодні о 07:58. Нових карток і змін з дошки Genesis після цього часу тут немає. Твої зміни в CRM збережено — вони підуть у Trello, щойно зʼєднання повернеться. | повідомлення стану | змішаний — наш підпис + дані: час із джерела, назва групи — задає користувач |  |
| `board.incoming.btn_sprobuvaty_shche` | Дошка · помилка | incoming | Спробувати ще | Спробувати ще | без змін | кнопка | наш | дія: ще-раз |
| `board.incoming.btn_pereviryty_pidkliuchennia_trel` | Дошка · помилка | incoming | Підключити Trello | Перевірити підключення Trello | Підключити Trello | кнопка | наш | дія: trello-знову |
| `board.incoming.btn_pratsiuvaty_zi_zberezhenymy` | Дошка · помилка | incoming | Працювати зі збереженими задачами | Працювати зі збереженими | Працювати зі збереженими задачами | кнопка | наш |  |
| `board.incoming.title_synkhronizatsiia_z_trello` | Дошка · завантаження | incoming | Синхронізую Trello і Telegram… | Синхронізація з Trello і Telegram… | Синхронізую Trello і Telegram… | заголовок | наш | система |
| `board.incoming.msg_x_2` | Дошка · завантаження | incoming | … | … | дані — не чіпаємо | повідомлення стану | дані: число з даних |  |
| `board.incoming.msg_trello_otrymuiu_kartky` | Дошка · завантаження | incoming | Trello … — отримую картки з дошки Genesis | Trello … — отримую картки з дошки Genesis | без змін | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.incoming.msg_telegram_pereviriaiu_bota` | Дошка · завантаження | incoming | Telegram … — перевіряю бота в робочому чаті | Telegram … — перевіряю бота в робочому чаті | без змін | повідомлення стану | наш |  |
| `board.incoming.msg_3` | Дошка · board-achievement, board-approved, board-bot-warn, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | 3 | 3 | дані — не чіпаємо | повідомлення стану | дані: число з даних |  |
| `board.incoming.label_mozhlyvi_zadachi_z` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | можливі задачі з Telegram ще не розібрані | можливі задачі з Telegram чекають розбору | можливі задачі з Telegram ще не розібрані | підпис поля | наш | назва: можливі-задачі |
| `board.incoming.title_3_mozhlyvi_zadachi` | Дошка · board-achievement, board-approved, board-bot-warn, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | 3 можливі задачі з Telegram ще не розібрані | 3 можливі задачі з Telegram чекають розбору | 3 можливі задачі з Telegram ще не розібрані | заголовок | наш | назва: можливі-задачі |
| `board.incoming.msg_09_12` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | 09:12 | 09:12 | дані — не чіпаємо | повідомлення стану | дані: час із джерела |  |
| `board.incoming.msg_trello_09_12` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | Trello 09:12 — дошку Genesis синхронізовано о 09:12 | Trello 09:12 — дошку Genesis синхронізовано о 09:12 | без змін | повідомлення стану | змішаний — наш підпис + дані: час із джерела, назва групи — задає користувач |  |
| `board.incoming.msg_povidomlennia_z_robochoho` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | Повідомлення з робочого чату без відмітки. Найстаріше — «Можеш глянути макет картки товару до вечора?», 2 год тому. | Повідомлення з робочого чату без відмітки. Найстаріше — «Можеш глянути макет картки товару до вечора?», 2 год тому. | без змін | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `board.incoming.btn_rozibraty_3` | Дошка · board-achievement, board-approved, board-bot-warn, board-drag, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | incoming | Розібрати · 3 | Розібрати 3 | Розібрати · 3 | кнопка | наш | назва: можливі-задачі, дія: розібрати |
| `board.kanban.title_zadachi_z_trello` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Задачі з Trello, Telegram і особисте за статусами *(прихований заголовок)* | Задачі з Trello, Telegram і особисте за статусами | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.title_tasks` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Задачі | Tasks | Задачі | заголовок | наш | система |
| `board.kanban.msg_dodai_zadachu_abo` | Дошка · порожній | kanban | Додай задачу або підключи джерело | Додай задачу або підключи джерело | без змін | повідомлення стану | наш |  |
| `board.kanban.btn_dodaty_svoiu_zadachu` | Дошка · порожній | kanban | Додати свою задачу | Додати свою задачу | без змін | кнопка | наш |  |
| `board.kanban.title_in_progress` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | В роботі | In Progress | В роботі | заголовок | наш | система |
| `board.kanban.title_in_review` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | На ревʼю | In Review | На ревʼю | заголовок | наш | система |
| `board.kanban.title_approved` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Апрув | Approved | Апрув | заголовок | наш | назва: апрув, система |
| `board.kanban.label_genesis` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Genesis | Genesis | дані — не чіпаємо | підпис поля | дані: назва групи — задає користувач |  |
| `board.kanban.title_baner_dlia_email` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Банер для email-розсилки | Банер для email-розсилки | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_40` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 40 | XP 40 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.msg_zberezhena_kopiia_z` | Дошка · помилка | kanban | Збережена копія з Trello · 07:58 | Збережена копія з Trello · 07:58 | без змін | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `board.kanban.label_2_hod` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~2 год | ~2 год | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.btn_peremistyty_baner_dlia` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | В роботу: «Банер для email-розсилки» *(aria-label)* | Перемістити «Банер для email-розсилки» в In Progress | В роботу: «Банер для email-розсилки» | кнопка | змішаний — наш підпис + дані: назва задачі | дія: в-роботу |
| `board.kanban.btn_v_robotu` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | В роботу | В роботу | без змін | кнопка | наш | дія: в-роботу |
| `board.kanban.title_obkladynka_dlia_statti` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Обкладинка для статті в блог | Обкладинка для статті в блог | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_20` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 20 | XP 20 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_1_hod` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~1 год | ~1 год | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_monolead` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Monolead | Monolead | дані — не чіпаємо | підпис поля | дані: назва групи — задає користувач |  |
| `board.kanban.title_maket_kartky_tovaru` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Макет картки товару | Макет картки товару | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_60` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 60 | XP 60 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_3_hod` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~3 год | ~3 год | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_osobyste` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Особисте | Особисте | без змін | підпис поля | наш |  |
| `board.kanban.title_zapysatysia_do_stomatoloha` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Записатися до стоматолога | Записатися до стоматолога | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_5` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 5 | XP 5 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_likar` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | лікар | лікар | без змін | підпис поля | наш |  |
| `board.kanban.label_15_khv` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~15 хв | ~15 хв | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.msg_likar_15_khv` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | лікар ~15 хв | лікар ~15 хв | без змін | повідомлення стану | наш |  |
| `board.kanban.title_ikonky_dlia_mobilnoho` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Іконки для мобільного меню | Іконки для мобільного меню | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_100` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 100 | XP 100 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_5_hod` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~5 год | ~5 год | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.title_dopomohty_prohramistu_z` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Допомогти програмісту з експортом SVG | Допомогти програмісту з експортом SVG | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_10` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 10 | XP 10 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_prokhannia` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Прохання | Прохання | без змін | підпис поля | наш |  |
| `board.kanban.label_30_khv` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~30 хв | ~30 хв | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.title_lendynh_aktsii_chorna` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Лендинг акції «Чорна п'ятниця» | Лендинг акції «Чорна п'ятниця» | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_120` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 120 | XP 120 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.label_6_hod` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | ~6 год | ~6 год | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.msg_chekaie_apruv_2` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Чекає апрув 2 дні | Чекає апрув 2 дні | без змін | повідомлення стану | наш | назва: апрув |
| `board.kanban.title_baner_dlia_storiz` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Банер для сторіз | Банер для сторіз | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.msg_chekaie_apruv_1` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Чекає апрув 1 день | Чекає апрув 1 день | без змін | повідомлення стану | наш | назва: апрув |
| `board.kanban.title_storinka_404` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Сторінка 404 | Сторінка 404 | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_30` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 30 | XP 30 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.msg_zakryto_sohodni` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Закрито сьогодні | Закрито сьогодні | без змін | повідомлення стану | наш |  |
| `board.kanban.title_post_dlia_kanalu` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | Пост для каналу | Пост для каналу | дані — не чіпаємо | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.kanban.label_xp_15` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | kanban | XP 15 | XP 15 | дані — не чіпаємо | підпис поля | дані: число з даних |  |
| `board.kanban.msg_pereneseno_z_uchora` | Дошка · успіх | kanban | Перенесено з учора · у плані першою | Перенесено з учора · у плані першою | без змін | повідомлення стану | наш |  |
| `board.kanban.msg_u_plani_na` | Дошка · успіх | kanban | У плані на сьогодні | У плані на сьогодні | без змін | повідомлення стану | наш |  |
| `board.timer.title_taimer` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, завантаження, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Таймер *(прихований заголовок)* | Таймер | без змін | заголовок | наш |  |
| `board.timer.label_zadacha_dlia_taimera` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Задача для таймера | Задача для таймера | без змін | підпис поля | наш |  |
| `board.timer.label_zadach_shche_nemaie` | Дошка · порожній | timer | Задач ще немає | Задач ще немає | без змін | підпис поля | наш |  |
| `board.timer.label_dodai_pershu_zadachu` | Дошка · порожній | timer | Додай першу задачу — і таймер запрацює | Додай першу задачу — і таймер запрацює | без змін | підпис поля | наш |  |
| `board.timer.btn_pochaty_taimer_zadach` | Дошка · порожній | timer | Почати таймер — задач ще немає *(aria-label)* | Почати таймер — задач ще немає | без змін | кнопка | наш |  |
| `board.timer.btn_dodaty_zadachu` | Дошка · порожній | timer | Додати задачу | Додати задачу | без змін | кнопка | наш |  |
| `board.timer.label_ikonky_dlia_mobilnoho` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Іконки для мобільного меню | Іконки для мобільного меню | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_dopomohty_prohramistu_z` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Допомогти програмісту з експортом SVG | Допомогти програмісту з експортом SVG | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_baner_dlia_email` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Банер для email-розсилки | Банер для email-розсилки | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_genesis_xp_100` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Genesis · XP 100 · ~5 год | Genesis · XP 100 · ~5 год | без змін | підпис поля | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.timer.msg_ne_zapushcheno` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-waiting, board-xp-pending, board-xp, базова | timer | не запущено | не запущено | без змін | повідомлення стану | наш |  |
| `board.timer.btn_pochaty_taimer` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-waiting, board-xp-pending, board-xp, базова | timer | Почати таймер *(aria-label)* | Почати таймер | без змін | кнопка | наш |  |
| `board.timer.msg_cheklist_zadachi_1` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Чекліст задачі · 1 з 8 | Чекліст задачі · 1 з 8 | без змін | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `board.timer.label_ikonka_koshyk_bazova` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Іконка «Кошик» — базова для стилю набору | Іконка «Кошик» — базова для стилю набору | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_ikonky_profil_i` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Іконки «Профіль» і «Налаштування» — тонша лінія, як у кошика | Іконки «Профіль» і «Налаштування» — тонша лінія, як у кошика | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_ikonka_poshuk_u` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Іконка «Пошук» у тому ж стилі | Іконка «Пошук» у тому ж стилі | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_aktyvnyi_i_neaktyvnyi` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Активний і неактивний стан для кожної іконки | Активний і неактивний стан для кожної іконки | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_rozmiry_24_i` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Розміри 24 і 32 px | Розміри 24 і 32 px | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_pereviryty_na_temnomu` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Перевірити на темному меню | Перевірити на темному меню | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_eksport_u_svg` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Експорт у SVG для розробника | Експорт у SVG для розробника | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_zalyty_v_kartku` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Залити в картку Trello на рев'ю | Залити в картку Trello на рев'ю | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.btn_usi_zadachi` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | timer | Усі задачі | Усі задачі | без змін | кнопка | наш |  |
| `board.timer.label_obkladynka_dlia_statti` | Дошка · успіх | timer | Обкладинка для статті в блог | Обкладинка для статті в блог | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_zapysatysia_do_stomatoloha` | Дошка · успіх | timer | Записатися до стоматолога | Записатися до стоматолога | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_genesis_xp_20` | Дошка · успіх | timer | Genesis · XP 20 · ~1 год · перша в плані | Genesis · XP 20 · ~1 год · перша в плані | без змін | підпис поля | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board.timer.msg_cheklist_zadachi_1_2` | Дошка · успіх | timer | Чекліст задачі · 1 з 5 | Чекліст задачі · 1 з 5 | без змін | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `board.timer.label_perechytaty_stattiu_i` | Дошка · успіх | timer | Перечитати статтю й виписати ключову думку | Перечитати статтю й виписати ключову думку | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_try_eskizy_kompozytsii` | Дошка · успіх | timer | Три ескізи композиції | Три ескізи композиції | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_rozmir_pid_bloh` | Дошка · успіх | timer | Розмір під блог — 1200 × 630 | Розмір під блог — 1200 × 630 | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_versiia_dlia_sotsmerezh` | Дошка · успіх | timer | Версія для соцмереж — 1080 × 1080 | Версія для соцмереж — 1080 × 1080 | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.label_eksport_u_jpg` | Дошка · успіх | timer | Експорт у JPG і залити в картку Trello | Експорт у JPG і залити в картку Trello | дані — не чіпаємо | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `board.timer.msg_ide` | Дошка · усі стани (текст з wireframes/_frame.js) | timer | іде | іде | без змін | повідомлення стану | наш |  |
| `board.timer.msg_na_pauzi` | Дошка · усі стани (текст з wireframes/_frame.js) | timer | на паузі | на паузі | без змін | повідомлення стану | наш |  |
| `board.timer.btn_pauza` | Дошка · усі стани (текст з wireframes/_frame.js) | timer | Пауза | Пауза | без змін | кнопка | наш |  |
| `board.timer.btn_prodovzhyty_taimer` | Дошка · усі стани (текст з wireframes/_frame.js) | timer | Продовжити таймер | Продовжити таймер | без змін | кнопка | наш |  |
| `board.today.title_sohodni_shche_nichoho` | Дошка · порожній | today | Сьогодні ще нічого не закрито | Сьогодні ще нічого не закрито | без змін | заголовок | наш |  |
| `board.today.msg_tut_bude_vydno` | Дошка · порожній | today | Закриєш задачу — тут зʼявиться, скільки XP і часу на неї пішло. | Тут буде видно, скільки ти зробив з урахуванням XP задач, час і XP. | Закриєш задачу — тут зʼявиться, скільки XP і часу на неї пішло. | повідомлення стану | наш |  |
| `board.today.btn_pidsumok_dnia` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, порожній, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | today | Підсумок дня | Підсумок дня | без змін | кнопка | наш | назва: підсумок-дня |
| `board.today.title_sohodni` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | today | Сьогодні | Сьогодні | без змін | заголовок | наш |  |
| `board.today.btn_do_nahorod` | Дошка · board-achievement, board-approved, board-bot-warn, board-counter, board-drag, помилка, board-mood-error, board-mood-skip, board-mood, board-new-task, board-nudge, board-pending, board-review, board-source-off, успіх, board-sync-pending, board-timer, board-waiting, board-xp-pending, board-xp, базова | today | До нагород | До нагород | без змін | кнопка | наш | назва: нагороди-бажання |
| `board.today.title_rakhuiu_shcho_zrobleno` | Дошка · завантаження | today | Рахую, що зроблено сьогодні… | Рахую, що зроблено сьогодні… | без змін | заголовок | наш |  |
| `board.today.title_nastrii_zberezheno_malo` | Дошка · успіх | today | Настрій «Втомлений» збережено — план під нього нижче | Настрій збережено: «Мало сил» — план під настрій готовий | Настрій «Втомлений» збережено — план під нього нижче | заголовок | наш | назва: настрої |
| `board.today.msg_sohodni_dribnishi_zadachi` | Дошка · успіх | today | Сьогодні дрібніші задачі й мʼякша ціль: 3 задачі на 65 XP, разом ~3 год 15 хв. Перенесене з учора — першим. | Сьогодні дрібніші задачі й мʼякша ціль: 3 задачі на 65 XP, разом ~3 год 15 хв. Перенесене з учора — першим. | без змін | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `board.today.msg_1_obkladynka_dlia` | Дошка · успіх | today | 1. Обкладинка для статті в блог · 20 XP · ~1 год | 1. Обкладинка для статті в блог · 20 XP · ~1 год | без змін | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних |  |
| `board.today.msg_2_baner_dlia` | Дошка · успіх | today | 2. Банер для email-розсилки · 40 XP · ~2 год | 2. Банер для email-розсилки · 40 XP · ~2 год | без змін | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних |  |
| `board.today.msg_3_zapysatysia_do` | Дошка · успіх | today | 3. Записатися до стоматолога · 5 XP · ~15 хв | 3. Записатися до стоматолога · 5 XP · ~15 хв | без змін | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних |  |
| `board.today.btn_pochaty_z_pershoi` | Дошка · успіх | today | Почати з першої задачі | Почати з першої задачі | без змін | кнопка | наш |  |
| `board-achievement.state.title_nova_achivka_pershyi` | Дошка · board-achievement | state | Нова ачівка: «Перший апрув» | Нова ачівка: «Перший approve» | Нова ачівка: «Перший апрув» | заголовок | наш | назва: апрув |
| `board-achievement.state.msg_iliustratsiia_achivky` | Дошка · board-achievement | state | ілюстрація ачівки | ілюстрація ачівки | без змін | повідомлення стану | наш | заглушка |
| `board-achievement.state.msg_vidkryto_v_kolektsii` | Дошка · board-achievement | state | Ачівку додано на вкладку «Ачівки» в «Мотивації». | Відкрито в колекції «Ачівки і Стіна пошани». | Ачівку додано на вкладку «Ачівки» в «Мотивації». | повідомлення стану | наш |  |
| `board-achievement.state.btn_dali` | Дошка · board-achievement | state | Відкрити ачівки | Далі | Відкрити ачівки | кнопка | наш |  |
| `board-approved.state.title_approved_30_xp` | Дошка · board-approved | state | Апрув: +30 XP | Approved! +30 XP | Апрув: +30 XP | заголовок | змішаний — наш підпис + дані: число з даних | назва: апрув, тон: оклик |
| `board-approved.state.msg_konfeti` | Дошка · board-approved | state | конфеті | конфеті | без змін | повідомлення стану | наш | заглушка |
| `board-approved.state.msg_storinka_404_otrymala` | Дошка · board-approved | state | «Сторінка 404» отримала апрув. +30 XP — у гаманці і в «Зароблено всього». | «Сторінка 404» отримала апрув. +30 XP у гаманець, у зароблене всього — теж. | «Сторінка 404» отримала апрув. +30 XP — у гаманці і в «Зароблено всього». | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних | назва: апрув |
| `board-approved.state.btn_dali` | Дошка · board-approved | state | На дошку | Далі | На дошку | кнопка | наш |  |
| `board-bot-warn.state.title_bot_ne_bachyt` | Дошка · board-bot-warn | state | Бот не бачить робочий чат | Бот не бачить робочий чат | без змін | заголовок | наш |  |
| `board-bot-warn.state.msg_povidomlennia_z_monolead` | Дошка · board-bot-warn | state | Бот не отримує нових повідомлень з чату Monolead. Його видалили з чату або ввімкнено privacy mode. Повідомлення, написані, поки бот їх не бачив, перешли боту вручну. | Повідомлення з Monolead можуть губитись. Бота видалили з чату або ввімкнено privacy mode. | Бот не отримує нових повідомлень з чату Monolead. Його видалили з чату або ввімкнено privacy mode. Повідомлення, написані, поки бот їх не бачив, перешли боту вручну. | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board-bot-warn.state.btn_pereviryty_bota` | Дошка · board-bot-warn | state | Перевірити бота | Перевірити бота | без змін | кнопка | наш |  |
| `board-counter.incoming.msg_4` | Дошка · board-counter | incoming | 4 | 4 | дані — не чіпаємо | повідомлення стану | дані: число з даних |  |
| `board-counter.incoming.title_4_mozhlyvi_zadachi` | Дошка · board-counter | incoming | 4 можливі задачі з Telegram ще не розібрані | 4 можливі задачі з Telegram чекають розбору | 4 можливі задачі з Telegram ще не розібрані | заголовок | наш | назва: можливі-задачі |
| `board-counter.incoming.btn_rozibraty_4` | Дошка · board-counter | incoming | Розібрати · 4 | Розібрати 4 | Розібрати · 4 | кнопка | наш | назва: можливі-задачі, дія: розібрати |
| `board-counter.state.title_nove_povidomlennia_bez` | Дошка · board-counter | state | Нове повідомлення без відмітки | Нове повідомлення без відмітки | без змін | заголовок | наш | назва: можливі-задачі |
| `board-counter.state.msg_lichylnyk_na_punkti` | Дошка · board-counter | state | Лічильник на пункті «Можливі задачі» тепер 4. Його видно з будь-якого екрана, доки повідомлення не розібране. | Лічильник на пункті «Можливі задачі» тепер 4. Він видно з будь-якого екрана, доки повідомлення не розібране. | Лічильник на пункті «Можливі задачі» тепер 4. Його видно з будь-якого екрана, доки повідомлення не розібране. | повідомлення стану | наш | назва: можливі-задачі |
| `board-counter.state.btn_rozibraty_4` | Дошка · board-counter | state | Розібрати · 4 | Розібрати 4 | Розібрати · 4 | кнопка | наш | назва: можливі-задачі, дія: розібрати |
| `board-drag.state.title_baner_dlia_email` | Дошка · board-drag | state | «Банер для email-розсилки» → В роботі | «Банер для email-розсилки» → In Progress | «Банер для email-розсилки» → В роботі | заголовок | змішаний — наш підпис + дані: назва задачі |  |
| `board-drag.state.msg_status_zmineno_taimer` | Дошка · board-drag | state | Задача в роботі. Таймер — поруч, у секції «Таймер». | Статус змінено; таймер можна запустити тут же, у секції «Таймер». | Задача в роботі. Таймер — поруч, у секції «Таймер». | повідомлення стану | наш |  |
| `board-drag.state.btn_skasuvaty` | Дошка · board-drag | state | Скасувати | Скасувати | без змін | кнопка | наш |  |
| `board-drag.state.btn_dali` | Дошка · board-drag | state | Відкрити задачу | Далі | Відкрити задачу | кнопка | наш |  |
| `board-link-error.state.title_posylannia_ne_spratsiuvalo` | Дошка · board-link-error | state | Посилання не спрацювало | Посилання не спрацювало | без змін | заголовок | наш |  |
| `board-link-error.state.msg_posylannia_prostrochene_abo` | Дошка · board-link-error | state | Посилання прострочене або вже використане. Надішлю нове — воно діятиме 15 хвилин [?]. | Посилання прострочене або вже використане. Надішлю нове — воно діятиме 15 хвилин [?]. | без змін | повідомлення стану | наш | заглушка |
| `board-link-error.state.btn_nadislaty_nove_posylannia` | Дошка · board-link-error | state | Надіслати нове посилання | Надіслати нове посилання | без змін | кнопка | наш |  |
| `board-login.state.title_vkhid_u_crm` | Дошка · board-login | state | Вхід у CRM-MMMY | Вхід у CRM-MMMY | без змін | заголовок | наш |  |
| `board-login.state.msg_odyn_korystuvach_bez` | Дошка · board-login | state | Один користувач — без пароля. Надішлю посилання для входу на пошту. | Один користувач — без пароля. Надішлю посилання для входу на пошту. | без змін | повідомлення стану | наш |  |
| `board-login.state.label_email` | Дошка · board-login | state | Пошта | Email | Пошта | підпис поля | наш |  |
| `board-login.state.label_posylannia_diie_15` | Дошка · board-login | state | Посилання діє 15 хвилин [?]. | Посилання діє 15 хвилин [?]. | без змін | підпис поля | наш | заглушка |
| `board-login.state.btn_nadislaty_posylannia` | Дошка · board-login | state | Надіслати посилання | Надіслати посилання | без змін | кнопка | наш |  |
| `board-login-error.state.title_vkhid_u_crm` | Дошка · board-login-error | state | Вхід у CRM-MMMY | Вхід у CRM-MMMY | без змін | заголовок | наш |  |
| `board-login-error.state.label_email` | Дошка · board-login-error | state | Пошта | Email | Пошта | підпис поля | наш |  |
| `board-login-error.state.label_designer` | Дошка · board-login-error | state | designer@ | designer@ | дані — не чіпаємо | підпис поля | дані: введене користувачем |  |
| `board-login-error.state.msg_skhozhe_v_adresi` | Дошка · board-login-error | state | Схоже, в адресі помилка. Перевір, чи є домен після «@», наприклад name@gmail.com. | Схоже, в адресі помилка. Перевір, чи є домен після «@», наприклад name@gmail.com. | без змін | повідомлення стану | змішаний — наш підпис + дані: дані користувача або файлу |  |
| `board-login-error.state.btn_sprobuvaty_shche` | Дошка · board-login-error | state | Спробувати ще | Спробувати ще | без змін | кнопка | наш | дія: ще-раз |
| `board-login-sent.state.title_lyst_nadislano` | Дошка · board-login-sent | state | Лист надіслано | Лист надіслано | без змін | заголовок | наш |  |
| `board-login-sent.state.msg_vidkryi_lyst_vid` | Дошка · board-login-sent | state | Відкрий лист від CRM-MMMY і натисни посилання. Якщо листа немає за хвилину — глянь у «Спам». | Відкрий лист від CRM-MMMY і натисни посилання. Якщо листа немає за хвилину — глянь у «Спам». | без змін | повідомлення стану | наш |  |
| `board-login-sent.state.btn_vidkryty_doshku_posylannia` | Дошка · board-login-sent | state | Відкрити дошку (посилання з листа) | Відкрити дошку (посилання з листа) | без змін | кнопка | наш |  |
| `board-login-sent.state.btn_lyst_ne_pryishov` | Дошка · board-login-sent | state | Лист не прийшов | Лист не прийшов | без змін | кнопка | наш |  |
| `board-mood.state.title_iakyi_sohodni_nastrii` | Дошка · board-mood | state | Який сьогодні настрій? | Який сьогодні настрій? | без змін | заголовок | наш |  |
| `board-mood.state.btn_zariadzhenyi` | Дошка · board-mood | state | Заряджений | Заряджений | без змін | кнопка | наш | назва: настрої |
| `board-mood.state.btn_normalno` | Дошка · board-mood | state | Нормально | Нормально | без змін | кнопка | наш | назва: настрої |
| `board-mood.state.btn_vtomlenyi` | Дошка · board-mood | state | Втомлений | Втомлений | без змін | кнопка | наш | назва: настрої |
| `board-mood.state.btn_pohanyi` | Дошка · board-mood | state | Поганий | Поганий | без змін | кнопка | наш | назва: настрої |
| `board-mood.state.msg_vid_nastroiu_zalezhyt` | Дошка · board-mood | state | Від настрою залежить тема дня і план: при поганому — дрібніші задачі. Список настроїв ще відкритий [?]. | Від настрою залежить тема дня і план: при поганому — дрібніші задачі. Список настроїв ще відкритий [?]. | без змін | повідомлення стану | наш | заглушка |
| `board-mood.state.btn_zberehty_nastrii` | Дошка · board-mood | state | Зберегти настрій | Зберегти настрій | без змін | кнопка | наш |  |
| `board-mood.state.btn_propustyty` | Дошка · board-mood | state | Пропустити | Пропустити | без змін | кнопка | наш |  |
| `board-mood-error.state.title_nastrii_ne_zberezheno` | Дошка · board-mood-error | state | Настрій не збережено | Настрій не збережено | без змін | заголовок | наш |  |
| `board-mood-error.state.msg_ne_vdalosia_zberehty` | Дошка · board-mood-error | state | Не вдалося зберегти настрій. Поки що тема стандартна; спробуй ще або працюй далі. | Не вдалося зберегти настрій. Поки що тема стандартна; спробуй ще або працюй далі. | без змін | повідомлення стану | наш |  |
| `board-mood-error.state.btn_sprobuvaty_shche` | Дошка · board-mood-error | state | Спробувати ще | Спробувати ще | без змін | кнопка | наш | дія: ще-раз |
| `board-mood-error.state.btn_dali_bez_nastroiu` | Дошка · board-mood-error | state | На дошку | Далі без настрою | На дошку | кнопка | наш |  |
| `board-mood-skip.state.title_zvychainyi_plan_na` | Дошка · board-mood-skip | state | Звичайний план на сьогодні | Звичайний план на сьогодні | без змін | заголовок | наш |  |
| `board-mood-skip.state.msg_nastrii_ne_vybrano` | Дошка · board-mood-skip | state | Настрій не вибрано — тема стандартна, план за пріоритетом груп і задач. | Настрій не вибрано — тема стандартна, план за пріоритетом груп і задач. | без змін | повідомлення стану | наш |  |
| `board-mood-skip.state.btn_vse_zh_vybraty` | Дошка · board-mood-skip | state | Вибрати настрій | Все ж вибрати настрій | Вибрати настрій | кнопка | наш |  |
| `board-new-task.state.title_nova_zadacha_maket` | Дошка · board-new-task | state | Нова задача: «Макет банера для сторіз» | Нова задача: «Макет банера для сторіз» | без змін | заголовок | змішаний — наш підпис + дані: назва задачі |  |
| `board-new-task.state.msg_monolead_povidomlennia_z` | Дошка · board-new-task | state | Monolead · повідомлення з відміткою — картку підсвічено в колонці «Задачі». | Monolead · повідомлення з відміткою — картку підсвічено в колонці Tasks. | Monolead · повідомлення з відміткою — картку підсвічено в колонці «Задачі». | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `board-new-task.state.btn_dali` | Дошка · board-new-task | state | На дошку | Далі | На дошку | кнопка | наш |  |
| `board-nudge.state.title_povidomlennia_chekaie_ponad` | Дошка · board-nudge | state | Повідомлення чекає понад 4 години | Повідомлення чекає понад 4 години | без змін | заголовок | наш |  |
| `board-nudge.state.msg_mozhesh_hlianuty_maket` | Дошка · board-nudge | state | «Можеш глянути макет картки товару до вечора?» — без відмітки, з 09:40. Схоже на задачу. | «Можеш глянути макет картки товару до вечора?» — без відмітки, з 09:40. Схоже на задачу. | без змін | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала, час із джерела |  |
| `board-nudge.state.btn_rozibraty_zaraz` | Дошка · board-nudge | state | Розібрати · 3 | Розібрати зараз | Розібрати · 3 | кнопка | наш | назва: можливі-задачі, дія: розібрати |
| `board-pending.state.title_kupyty_fon_dlia` | Дошка · board-pending | state | «Купити фон для фото» — очікує відправки | «Купити фон для фото» — очікує відправки | без змін | заголовок | змішаний — наш підпис + дані: назва задачі |  |
| `board-pending.state.msg_zadachu_zberezheno_na` | Дошка · board-pending | state | Задачу збережено на пристрої. Відправлю, щойно буде зʼєднання; на картці позначка «очікує відправки». | Задачу збережено на пристрої. Відправлю, щойно буде зʼєднання; на картці позначка «очікує відправки». | без змін | повідомлення стану | наш |  |
| `board-pending.state.btn_dali` | Дошка · board-pending | state | Відправити зараз | Далі | Відправити зараз | кнопка | наш |  |
| `board-review.state.title_ikonky_dlia_mobilnoho` | Дошка · board-review | state | «Іконки для мобільного меню» — на ревʼю | «Іконки для мобільного меню» — In Review | «Іконки для мобільного меню» — на ревʼю | заголовок | змішаний — наш підпис + дані: назва задачі |  |
| `board-review.state.msg_faily_zdano_v` | Дошка · board-review | state | Файли здано в Trello; чекаю апрув. Таймер зупинено — 4:52 записано в задачу. | Файли здано в Trello; чекаю апрув. Таймер зупинено — 4:52 записано в задачу. | без змін | повідомлення стану | змішаний — наш підпис + дані: час із джерела | назва: апрув |
| `board-review.state.btn_dali` | Дошка · board-review | state | Почати наступну задачу | Далі | Почати наступну задачу | кнопка | наш |  |
| `board-source-off.state.title_trello_vidkliucheno_reshta` | Дошка · board-source-off | state | Trello відключено — решта працює | Trello відключено — решта працює | без змін | заголовок | наш |  |
| `board-source-off.state.msg_zadachi_z_trello` | Дошка · board-source-off | state | Задачі з Trello — збережена копія на 07:58. Telegram і особисті задачі оновлюються як завжди. | Задачі з Trello показано збереженими на 07:58. Telegram і особисті задачі оновлюються як завжди. | Задачі з Trello — збережена копія на 07:58. Telegram і особисті задачі оновлюються як завжди. | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `board-source-off.state.btn_pidkliuchyty_trello_znovu` | Дошка · board-source-off | state | Підключити Trello | Підключити Trello знову | Підключити Trello | кнопка | наш | дія: trello-знову |
| `board-sync-pending.state.title_zberezheno_v_crm` | Дошка · board-sync-pending | state | Збережено в CRM — чекаю на Trello | Збережено в CRM — чекаю на Trello | без змін | заголовок | наш |  |
| `board-sync-pending.state.label_trello` | Дошка · board-sync-pending | state | Trello | Trello | без змін | підпис поля | наш |  |
| `board-sync-pending.state.msg_x` | Дошка · board-sync-pending | state | … | … | дані — не чіпаємо | повідомлення стану | дані: число з даних |  |
| `board-sync-pending.state.msg_trello` | Дошка · board-sync-pending | state | Trello … | Trello … | без змін | повідомлення стану | наш |  |
| `board-sync-pending.state.msg_peremishchennia_kartky_pide` | Дошка · board-sync-pending | state | Картка переїде в Trello, щойно зʼєднання відповість. Нічого не загубиться. | Переміщення картки піде в Trello, щойно зʼєднання відповість. Нічого не загубиться. | Картка переїде в Trello, щойно зʼєднання відповість. Нічого не загубиться. | повідомлення стану | наш |  |
| `board-sync-pending.state.btn_dali` | Дошка · board-sync-pending | state | Відкрити задачу | Далі | Відкрити задачу | кнопка | наш |  |
| `board-timer.timer.msg_ide` | Дошка · board-timer | timer | іде | іде | без змін | повідомлення стану | наш |  |
| `board-timer.timer.btn_pauza` | Дошка · board-timer | timer | Пауза *(aria-label)* | Пауза | без змін | кнопка | наш |  |
| `board-waiting.state.title_chekaie_apruv_2` | Дошка · board-waiting | state | Чекає апрув 2 дні | Чекає апрув 2 дні | без змін | заголовок | наш | назва: апрув |
| `board-waiting.state.msg_lendynh_aktsii_chorna` | Дошка · board-waiting | state | «Лендинг акції «Чорна пʼятниця»» на ревʼю вже 2 дні. Можна нагадати в Trello. | «Лендинг акції «Чорна пʼятниця»» у In Review уже 2 дні. Можна нагадати в Trello. | «Лендинг акції «Чорна пʼятниця»» на ревʼю вже 2 дні. Можна нагадати в Trello. | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `board-waiting.state.btn_nahadaty_v_trello` | Дошка · board-waiting | state | Нагадати в Trello | Нагадати в Trello | без змін | кнопка | наш |  |
| `board-waiting.state.btn_dali` | Дошка · board-waiting | state | На дошку | Далі | На дошку | кнопка | наш |  |
| `board-xp.state.title_30_xp_u` | Дошка · board-xp | state | +30 XP · у гаманці 270 | +30 XP · у гаманці 270 | без змін | заголовок | змішаний — наш підпис + дані: число з даних |  |
| `board-xp.state.msg_balans_na_punkti` | Дошка · board-xp | state | Баланс на пункті «Мотивація» оновлено: у гаманці 270 XP, зароблено всього 1 210. | Баланс на пункті «Мотивація» оновлено: у гаманці 270 XP, зароблено всього 1 210. | без змін | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `board-xp.state.btn_dali` | Дошка · board-xp | state | До нагород | Далі | До нагород | кнопка | наш |  |
| `board-xp-pending.state.title_xp_donarakhuiu_piznishe` | Дошка · board-xp-pending | state | XP донарахую пізніше | XP донарахую пізніше | без змін | заголовок | наш |  |
| `board-xp-pending.state.msg_zadachu_zakryto_ale` | Дошка · board-xp-pending | state | Задачу закрито, але XP не записався. Повторюю у фоні — у гаманці зʼявиться саме, нічого робити не треба. | Задачу закрито, але XP не записався. Повторюю у фоні — у гаманці зʼявиться саме, нічого робити не треба. | без змін | повідомлення стану | наш |  |
| `board-xp-pending.state.btn_dali` | Дошка · board-xp-pending | state | На дошку | Далі | На дошку | кнопка | наш |  |
| `task.header.title_zadacha` | Задача · помилка, завантаження, task-paused, task-timer, базова | header | Задача |  |  | заголовок | наш |  |
| `task.materials.title_materialy` | Задача · помилка, task-paused, task-timer, базова | materials | Матеріали |  |  | заголовок | наш |  |
| `task.materials.label_figma` | Задача · помилка, task-paused, task-timer, базова | materials | Figma |  |  | підпис поля | наш |  |
| `task.materials.btn_maket_rozsylky_freim` | Задача · помилка, task-paused, task-timer, базова | materials | Макет розсилки — фрейм «Black Friday» |  |  | кнопка | змішаний — наш підпис + дані: назви з Trello чи Figma |  |
| `task.materials.label_trello` | Задача · помилка, task-paused, task-timer, базова | materials | Trello |  |  | підпис поля | наш |  |
| `task.materials.msg_trello_brief_black` | Задача · помилка | materials | Trello brief-black-friday.pdf — вкладення недоступне. Trello не віддав файл; оригінал картки відкривається. |  |  | повідомлення стану | змішаний — наш підпис + дані: дані користувача або файлу |  |
| `task.materials.label_posylannia` | Задача · помилка, task-paused, task-timer, базова | materials | Посилання |  |  | підпис поля | наш |  |
| `task.materials.btn_haid_po_banerakh` | Задача · помилка, task-paused, task-timer, базова | materials | Гайд по банерах для розсилок |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `task.materials.label_telegram` | Задача · помилка, task-paused, task-timer, базова | materials | Telegram |  |  | підпис поля | наш |  |
| `task.materials.btn_utochnennia_rozmiru_banera` | Задача · помилка, task-paused, task-timer, базова | materials | Уточнення розміру банера |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `task.materials.msg_telegram_utochnennia_rozmiru` | Задача · помилка, task-paused, task-timer, базова | materials | Telegram Уточнення розміру банера · з робочого чату |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `task.materials.btn_sprobuvaty_shche` | Задача · помилка | materials | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `task.materials.btn_vidkryty_oryhinal_u` | Задача · помилка | materials | Відкрити оригінал у Trello |  |  | кнопка | наш |  |
| `task.materials.btn_prodovzhyty_bez_vkladennia` | Задача · помилка | materials | Продовжити без вкладення |  |  | кнопка | наш |  |
| `task.materials.title_zavantazhuiu_materialy_z` | Задача · завантаження | materials | Завантажую матеріали з Trello… |  |  | заголовок | наш |  |
| `task.materials.btn_brief_black_friday` | Задача · task-paused, task-timer, базова | materials | brief-black-friday.pdf |  |  | кнопка | змішаний — наш підпис + дані: дані користувача або файлу |  |
| `task.materials.msg_trello_brief_black_2` | Задача · task-paused, task-timer, базова | materials | Trello brief-black-friday.pdf · вкладення картки |  |  | повідомлення стану | змішаний — наш підпис + дані: дані користувача або файлу |  |
| `task.materials.msg_previu_vkladennia` | Задача · task-paused, task-timer, базова | materials | прев'ю вкладення |  |  | повідомлення стану | наш | заглушка |
| `task.timer.title_taimer` | Задача · помилка, завантаження, task-paused, task-timer, базова | timer | Таймер |  |  | заголовок | наш |  |
| `task.timer.btn_zupynyty` | Задача · помилка, task-paused, task-timer, базова | timer | Зупинити |  |  | кнопка | наш |  |
| `task.timer.msg_taimer_vydno_na` | Задача · помилка, task-paused, task-timer, базова | timer | Таймер видно на всіх екранах. Якщо тебе не буде 15 хв [?], він стане на паузу сам. |  |  | повідомлення стану | наш | заглушка |
| `task.timer.msg_taimer_zapustytsia_shchoino` | Задача · завантаження | timer | Таймер запуститься, щойно задача відкриється. |  |  | повідомлення стану | наш |  |
| `task.todo.title_baner_dlia_email` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | Банер для email-розсилки |  |  | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `task.todo.label_xp_40` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | XP 40 |  |  | підпис поля | дані: число з даних |  |
| `task.todo.label_genesis` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | Genesis |  |  | підпис поля | дані: назва групи — задає користувач |  |
| `task.todo.label_zadacha` | Задача · помилка, task-paused, task-timer, базова | todo | Задача |  |  | підпис поля | наш |  |
| `task.todo.label_2_hod` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | ~2 год |  |  | підпис поля | дані: число з даних |  |
| `task.todo.label_xp_vybrano_z` | Задача · помилка, task-paused, task-timer, базова | todo | XP вибрано з варіантів CRM: 30 · 40 · 60 — за схожими задачами і ~2 год |  |  | підпис поля | наш |  |
| `task.todo.msg_tasks` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | Tasks |  |  | повідомлення стану | наш | система |
| `task.todo.msg_in_progress` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | In Progress |  |  | повідомлення стану | наш | система |
| `task.todo.msg_in_review` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | In Review |  |  | повідомлення стану | наш | система |
| `task.todo.msg_approved` | Задача · помилка, завантаження, task-paused, task-timer, базова | todo | Approved |  |  | повідомлення стану | наш | назва: апрув, система |
| `task.todo.msg_baner_600_na` | Задача · помилка, task-paused, task-timer, базова | todo | Банер 600 на 300 px для листа про знижки до Чорної п'ятниці. Текст і посилання на акцію — в описі картки. |  |  | повідомлення стану | наш |  |
| `task.todo.title_cheklist_z_trello` | Задача · помилка, task-paused, task-timer, базова | todo | Чекліст з Trello |  |  | заголовок | наш |  |
| `task.todo.label_variant_dlia_svitloi` | Задача · помилка, task-paused, task-timer, базова | todo | Варіант для світлої теми листа |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `task.todo.label_eksport_u_png` | Задача · помилка, task-paused, task-timer, базова | todo | Експорт у PNG 2x |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `task.todo.label_zalyty_v_kartku` | Задача · помилка, task-paused, task-timer, базова | todo | Залити в картку Trello на рев'ю |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `task.todo.btn_vidkryty_kartku_v` | Задача · помилка, task-paused, task-timer, базова | todo | Відкрити картку в Trello |  |  | кнопка | наш |  |
| `task.todo.msg_postavyv_u_trello` | Задача · помилка, task-paused, task-timer, базова | todo | Поставив у Trello: проджект-менеджер · Відкрити картку в Trello |  |  | повідомлення стану | наш |  |
| `task.todo.btn_peredaty_v_in` | Задача · помилка, task-paused, task-timer, базова | todo | Передати в In Review |  |  | кнопка | наш | дія: в-рев'ю |
| `task.todo.msg_otrymuiu_opys_i` | Задача · завантаження | todo | Отримую опис і чекліст з картки Trello… |  |  | повідомлення стану | наш |  |
| `task-paused.state.title_taimer_na_pauzi` | Задача · task-paused | state | Таймер на паузі |  |  | заголовок | наш |  |
| `task-paused.state.msg_10_khvylyn_bez` | Задача · task-paused | state | 10 хвилин без активності — поставив на паузу. Ці 10 хвилин не записано [?]. |  |  | повідомлення стану | наш | заглушка |
| `task-paused.state.btn_prodovzhyty` | Задача · task-paused | state | Продовжити |  |  | кнопка | наш |  |
| `task-paused.state.btn_zupynyty_i_zapysaty` | Задача · task-paused | state | Зупинити і записати |  |  | кнопка | наш |  |
| `task-timer.state.title_taimer_ide_0` | Задача · task-timer | state | Таймер іде · 0:42 |  |  | заголовок | змішаний — наш підпис + дані: час із джерела |  |
| `task-timer.state.msg_plashka_0_42` | Задача · task-timer | state | Плашка «▶ 0:42 · Іконки для мобільного меню» видна на всіх екранах; у вкладці браузера теж час. |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі, час із джерела |  |
| `task-timer.state.btn_pauza` | Задача · task-timer | state | Пауза |  |  | кнопка | наш |  |
| `task-timer.state.btn_zdaty_v_in` | Задача · task-timer | state | Здати в In Review |  |  | кнопка | наш | дія: в-рев'ю |
| `capture.fields.title_perevir_pered_zberezhenniam` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, capture-parsed, базова | fields | Перевір перед збереженням |  |  | заголовок | наш |  |
| `capture.fields.label_nazva` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Назва |  |  | підпис поля | наш |  |
| `capture.fields.label_mozhna_dyktuvaty_klaviaturoiu` | Швидке додавання · помилка, capture-heard-error | fields | Можна диктувати клавіатурою телефона — кнопка мікрофона на клавіатурі |  |  | підпис поля | наш |  |
| `capture.fields.label_hrupa` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Група |  |  | підпис поля | наш |  |
| `capture.fields.label_genesis` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Genesis |  |  | підпис поля | дані: назва групи — задає користувач |  |
| `capture.fields.label_monolead` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Monolead |  |  | підпис поля | дані: назва групи — задає користувач |  |
| `capture.fields.label_osobyste` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Особисте |  |  | підпис поля | наш |  |
| `capture.fields.label_bez_rozpiznanoi_hrupy` | Швидке додавання · помилка, capture-heard-error | fields | Без розпізнаної групи ставлю «Особисте» |  |  | підпис поля | наш |  |
| `capture.fields.label_dedlain` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Дедлайн |  |  | підпис поля | наш |  |
| `capture.fields.label_napryklad_zavtra_do` | Швидке додавання · помилка, capture-heard-error | fields | Наприклад: «завтра», «до пʼятниці» |  |  | підпис поля | наш |  |
| `capture.fields.label_pryblyznyi_chas` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Приблизний час |  |  | підпис поля | наш |  |
| `capture.fields.label_xp_za_zadachu` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | XP за задачу |  |  | підпис поля | наш |  |
| `capture.fields.label_10_xp` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | 10 XP |  |  | підпис поля | дані: число з даних |  |
| `capture.fields.label_20_xp` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | 20 XP |  |  | підпис поля | дані: число з даних |  |
| `capture.fields.label_30_xp` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | 30 XP |  |  | підпис поля | дані: число з даних |  |
| `capture.fields.label_svoie` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | своє |  |  | підпис поля | наш |  |
| `capture.fields.label_varianty_xp_ziavliatsia` | Швидке додавання · помилка, capture-heard-error | fields | Варіанти XP зʼявляться, щойно введеш назву і час |  |  | підпис поля | наш |  |
| `capture.fields.label_typ` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Тип |  |  | підпис поля | наш |  |
| `capture.fields.title_zadacha` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Задача |  |  | заголовок | наш |  |
| `capture.fields.label_prokhannia_nezaplanovane_z` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Прохання — незаплановане, з таймером |  |  | підпис поля | наш |  |
| `capture.fields.btn_zberehty` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-parsed, capture-saving, базова | fields | Зберегти |  |  | кнопка | наш |  |
| `capture.fields.btn_skasuvaty` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-offline, capture-parsed, capture-saving, успіх, базова | fields | Скасувати |  |  | кнопка | наш |  |
| `capture.fields.msg_pole_pratsiuie_i` | Швидке додавання · помилка, capture-heard-error | fields | Поле працює і без мікрофона. |  |  | повідомлення стану | наш |  |
| `capture.fields.msg_mozhna_vvesty_vruchnu` | Швидке додавання · завантаження, capture-saving | fields | Можна ввести вручну. Поки говориш, поля заповнюються з голосу — будь-що можна виправити. |  |  | повідомлення стану | наш |  |
| `capture.fields.label_obkladynka_dlia_statti` | Швидке додавання · завантаження, capture-saving | fields | Обкладинка для статті… |  |  | підпис поля | дані: введене користувачем |  |
| `capture.fields.label_zapovniuietsia_z_holosu` | Швидке додавання · завантаження, capture-saving | fields | Заповнюється з голосу — уже почуто «обкладинку для статті…» |  |  | підпис поля | наш |  |
| `capture.fields.label_skazhy_abo_vybery` | Швидке додавання · завантаження, capture-saving | fields | Скажи або вибери групу |  |  | підпис поля | наш |  |
| `capture.fields.label_shche_ne_pochuto` | Швидке додавання · завантаження, capture-saving | fields | Ще не почуто. Без групи поставлю «Особисте» |  |  | підпис поля | наш |  |
| `capture.fields.label_neoboviazkovo` | Швидке додавання · завантаження, capture-saving | fields | Необовʼязково |  |  | підпис поля | наш |  |
| `capture.fields.label_varianty_xp_za` | Швидке додавання · завантаження, capture-saving | fields | Варіанти XP — за схожими задачами і часом; уточняться, коли договориш |  |  | підпис поля | наш |  |
| `capture.fields.msg_zberehty_mozhna_bud` | Швидке додавання · завантаження, capture-saving | fields | Зберегти можна будь-коли — навіть не договоривши. |  |  | повідомлення стану | наш |  |
| `capture.fields.title_zadachu_zberezheno` | Швидке додавання · capture-offline, успіх | fields | Задачу збережено |  |  | заголовок | наш |  |
| `capture.fields.msg_obkladynka_dlia_statti` | Швидке додавання · capture-offline, успіх | fields | «Обкладинка для статті в блог» — у колонці Tasks на дошці. |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `capture.fields.msg_dedlain_sereda_18` | Швидке додавання · capture-offline, успіх | fields | Дедлайн: середа, 18 листопада, 13:00 |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `capture.fields.msg_typ_zadacha` | Швидке додавання · capture-offline, успіх | fields | Тип: задача |  |  | повідомлення стану | наш |  |
| `capture.fields.msg_xp_20_1` | Швидке додавання · capture-offline, успіх | fields | XP: 20 · ~1 год |  |  | повідомлення стану | наш |  |
| `capture.fields.btn_vidkryty_na_doshtsi` | Швидке додавання · capture-offline, успіх | fields | Відкрити на дошці |  |  | кнопка | наш | дія: на-дошку |
| `capture.fields.btn_dodaty_shche_odnu` | Швидке додавання · capture-offline, успіх | fields | Додати ще одну |  |  | кнопка | наш |  |
| `capture.fields.label_obkladynka_dlia_statti_2` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | Обкладинка для статті в блог |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `capture.fields.label_rozpiznano_z_obkladynku` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | Розпізнано з «обкладинку для статті в блог» |  |  | підпис поля | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `capture.fields.label_rozpiznano_z_genesis` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | Розпізнано з «Genesis» |  |  | підпис поля | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `capture.fields.label_sereda_18_lystopada` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | Середа, 18 листопада, 13:00 |  |  | підпис поля | дані: введене користувачем |  |
| `capture.fields.label_rozpiznano_z_zavtra` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | Розпізнано з «завтра до обіду» |  |  | підпис поля | наш |  |
| `capture.fields.label_1_hod` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | ~1 год |  |  | підпис поля | дані: введене користувачем |  |
| `capture.fields.label_crm_proponuie_za` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | CRM пропонує за схожими задачами (обкладинки минулого тижня — по 20 XP) і часом ~1 год |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `capture.fields.msg_zberezhu_sam_cherez` | Швидке додавання · capture-edit, capture-fallback, capture-parsed, базова | fields | Збережу сам через 3 с [?], якщо нічого не змінювати. Без розпізнаної групи ставлю «Особисте». |  |  | повідомлення стану | наш | заглушка |
| `capture.header.title_shvydke_dodavannia` | Швидке додавання · capture-edit, помилка, capture-fallback, capture-heard-error, завантаження, capture-offline, capture-parsed, capture-saving, успіх, базова | header | Швидке додавання |  |  | заголовок | наш |  |
| `capture.voice.title_mikrofon_zaboroneno` | Швидке додавання · помилка, capture-heard-error | voice | Мікрофон заборонено |  |  | заголовок | наш |  |
| `capture.voice.msg_brauzer_ne_daie` | Швидке додавання · помилка, capture-heard-error | voice | Браузер не дає CRM доступу до мікрофона, тому я не можу тебе почути. |  |  | повідомлення стану | наш |  |
| `capture.voice.msg_1_natysny_na` | Швидке додавання · помилка, capture-heard-error | voice | 1. Натисни на значок замка зліва від адреси сайту. |  |  | повідомлення стану | наш |  |
| `capture.voice.msg_2_bilia_mikrofon` | Швидке додавання · помилка, capture-heard-error | voice | 2. Біля «Мікрофон» вибери «Дозволити». |  |  | повідомлення стану | наш |  |
| `capture.voice.msg_3_povernys_siudy` | Швидке додавання · помилка, capture-heard-error | voice | 3. Повернись сюди й натисни «Спробувати ще». |  |  | повідомлення стану | наш |  |
| `capture.voice.btn_sprobuvaty_shche` | Швидке додавання · помилка, capture-heard-error | voice | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `capture.voice.btn_vvesty_tekstom` | Швидке додавання · помилка, capture-heard-error | voice | Ввести текстом |  |  | кнопка | наш | дія: текстом |
| `capture.voice.title_slukhaiu` | Швидке додавання · завантаження, capture-saving | voice | Слухаю… |  |  | заголовок | наш |  |
| `capture.voice.msg_khvylia_holosu` | Швидке додавання · завантаження, capture-saving | voice | хвиля голосу |  |  | повідомлення стану | наш | заглушка |
| `capture.voice.msg_skazhy_zadachu_shcho` | Швидке додавання · завантаження, capture-saving | voice | Скажи задачу: що зробити, для якої групи і до коли. |  |  | повідомлення стану | наш |  |
| `capture.voice.msg_napryklad_zavtra_do` | Швидке додавання · завантаження, capture-saving | voice | Наприклад: «Завтра до обіду обкладинку для статті в блог, Genesis». |  |  | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала, назва групи — задає користувач |  |
| `capture.voice.btn_zupynyty` | Швидке додавання · завантаження, capture-saving | voice | Зупинити |  |  | кнопка | наш |  |
| `capture.voice.btn_skasuvaty` | Швидке додавання · завантаження, capture-saving | voice | Скасувати |  |  | кнопка | наш |  |
| `capture.voice.title_ty_skazav` | Швидке додавання · capture-edit, capture-fallback, capture-offline, capture-parsed, успіх, базова | voice | Ти сказав |  |  | заголовок | наш |  |
| `capture.voice.msg_zavtra_do_obidu` | Швидке додавання · capture-edit, capture-fallback, capture-offline, capture-parsed, успіх, базова | voice | «Завтра до обіду обкладинку для статті в блог, Genesis» |  |  | повідомлення стану | дані: цитата з Telegram, Trello або похвала, назва групи — задає користувач |  |
| `capture.voice.btn_dyktuvaty_shche_raz` | Швидке додавання · capture-edit, capture-fallback, capture-offline, capture-parsed, успіх, базова | voice | Диктувати ще раз |  |  | кнопка | наш | дія: ще-раз |
| `capture-edit.state.title_vyprav_shcho_ne` | Швидке додавання · capture-edit | state | Виправ, що не так |  |  | заголовок | наш |  |
| `capture-edit.state.label_nazva` | Швидке додавання · capture-edit | state | Назва |  |  | підпис поля | наш |  |
| `capture-edit.state.label_zapysatysia_do_stomatoloha` | Швидке додавання · capture-edit | state | Записатися до стоматолога |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `capture-edit.state.btn_genesis` | Швидке додавання · capture-edit | state | Genesis |  |  | кнопка | дані: назва групи — задає користувач |  |
| `capture-edit.state.btn_monolead` | Швидке додавання · capture-edit | state | Monolead |  |  | кнопка | дані: назва групи — задає користувач |  |
| `capture-edit.state.btn_osobyste` | Швидке додавання · capture-edit | state | Особисте |  |  | кнопка | наш |  |
| `capture-edit.state.label_dedlain` | Швидке додавання · capture-edit | state | Дедлайн |  |  | підпис поля | наш |  |
| `capture-edit.state.label_zavtra` | Швидке додавання · capture-edit | state | завтра |  |  | підпис поля | дані: введене користувачем |  |
| `capture-edit.state.btn_zberehty` | Швидке додавання · capture-edit | state | Зберегти |  |  | кнопка | наш |  |
| `capture-fallback.state.title_mikrofon_tut_ne` | Швидке додавання · capture-fallback | state | Мікрофон тут не працює — диктуй клавіатурою |  |  | заголовок | наш |  |
| `capture-fallback.state.label_zadacha` | Швидке додавання · capture-fallback | state | Задача |  |  | підпис поля | наш |  |
| `capture-fallback.state.label_natysny_mikrofon_na` | Швидке додавання · capture-fallback | state | Натисни мікрофон на клавіатурі телефона і скажи задачу. |  |  | підпис поля | наш |  |
| `capture-fallback.state.btn_rozibraty_tekst` | Швидке додавання · capture-fallback | state | Розібрати текст |  |  | кнопка | наш | назва: можливі-задачі |
| `capture-heard-error.state.title_ne_pochuv` | Швидке додавання · capture-heard-error | state | Не почув |  |  | заголовок | наш |  |
| `capture-heard-error.state.msg_nichoho_ne_rozpiznano` | Швидке додавання · capture-heard-error | state | Нічого не розпізнано. Скажи ще раз ближче до мікрофона або впиши текстом. |  |  | повідомлення стану | наш |  |
| `capture-heard-error.state.btn_slukhaty_shche_raz` | Швидке додавання · capture-heard-error | state | Слухати ще раз |  |  | кнопка | наш | дія: ще-раз |
| `capture-heard-error.state.btn_vpysaty_tekstom` | Швидке додавання · capture-heard-error | state | Вписати текстом |  |  | кнопка | наш | дія: текстом |
| `capture-offline.state.title_zberezheno_na_prystroi` | Швидке додавання · capture-offline | state | Збережено на пристрої |  |  | заголовок | наш |  |
| `capture-offline.state.msg_ziednannia_nemaie_zadacha` | Швидке додавання · capture-offline | state | Зʼєднання немає. Задача на дошці з позначкою «очікує відправки» — відправлю сам. |  |  | повідомлення стану | наш |  |
| `capture-offline.state.btn_na_doshku` | Швидке додавання · capture-offline | state | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `capture-parsed.state.title_perevir_zberezhu_cherez` | Швидке додавання · capture-parsed | state | Перевір — збережу через 3 с |  |  | заголовок | наш |  |
| `capture-parsed.state.msg_nazva_zapysatysia_do` | Швидке додавання · capture-parsed | state | Назва: Записатися до стоматолога |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `capture-parsed.state.msg_hrupa_osobyste` | Швидке додавання · capture-parsed | state | Група: Особисте |  |  | повідомлення стану | наш |  |
| `capture-parsed.state.msg_dedlain_zavtra` | Швидке додавання · capture-parsed | state | Дедлайн: завтра |  |  | повідомлення стану | наш |  |
| `capture-parsed.state.btn_zberehty_zaraz` | Швидке додавання · capture-parsed | state | Зберегти зараз |  |  | кнопка | наш |  |
| `capture-parsed.state.btn_vypravyty` | Швидке додавання · capture-parsed | state | Виправити |  |  | кнопка | наш |  |
| `capture-saving.state.title_zberihaiu` | Швидке додавання · capture-saving | state | Зберігаю… |  |  | заголовок | наш |  |
| `capture-saving.state.msg_zapysatysia_do_stomatoloha` | Швидке додавання · capture-saving | state | «Записатися до стоматолога» · Особисте · завтра |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `inbox.header.title_mozhlyvi_zadachi` | Можливі задачі · inbox-convert-error, inbox-convert, inbox-duplicate, порожній, помилка, завантаження, inbox-rejected, успіх, inbox-title, базова | header | Можливі задачі *(прихований заголовок)* |  |  | заголовок | наш | назва: можливі-задачі |
| `inbox.header.btn_novi_0` | Можливі задачі · порожній | header | Нові · 0 |  |  | кнопка | наш |  |
| `inbox.header.btn_vidkhyleni_5` | Можливі задачі · inbox-convert-error, inbox-convert, inbox-duplicate, порожній, помилка, завантаження, inbox-rejected, успіх, inbox-title, базова | header | Відхилені · 5 |  |  | кнопка | наш | дія: відхилені |
| `inbox.header.btn_novi_3` | Можливі задачі · inbox-convert-error, inbox-convert, inbox-duplicate, помилка, завантаження, inbox-title, базова | header | Нові · 3 |  |  | кнопка | наш |  |
| `inbox.header.btn_novi_2` | Можливі задачі · inbox-rejected, успіх | header | Нові · 2 |  |  | кнопка | наш |  |
| `inbox.messages.title_use_rozibrano_nichoho` | Можливі задачі · порожній | messages | Усе розібрано — нічого не загублено |  |  | заголовок | наш |  |
| `inbox.messages.msg_novi_povidomlennia_z` | Можливі задачі · порожній | messages | Нові повідомлення з робочого чату без відмітки з'являться тут. Лічильник — біля «Можливі задачі» в навігації. |  |  | повідомлення стану | наш | назва: можливі-задачі |
| `inbox.messages.btn_na_doshku` | Можливі задачі · порожній | messages | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `inbox.messages.btn_perehlianuty_vidkhyleni_5` | Можливі задачі · порожній | messages | Переглянути відхилені · 5 |  |  | кнопка | наш | дія: відхилені |
| `inbox.messages.title_ne_vdalosia_zavantazhyty` | Можливі задачі · inbox-convert-error, помилка | messages | Не вдалося завантажити повідомлення |  |  | заголовок | наш |  |
| `inbox.messages.msg_crm_ne_otrymala` | Можливі задачі · inbox-convert-error, помилка | messages | CRM не отримала список від сервера. Повідомлення, які бот уже зловив у робочому чаті, нікуди не зникли — лічильник показує 3. |  |  | повідомлення стану | наш |  |
| `inbox.messages.btn_sprobuvaty_shche` | Можливі задачі · inbox-convert-error, помилка | messages | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `inbox.messages.btn_nazad_na_doshku` | Можливі задачі · inbox-convert-error, помилка | messages | Назад на дошку |  |  | кнопка | наш | дія: на-дошку |
| `inbox.messages.title_zavantazhuiu_povidomlennia_z` | Можливі задачі · завантаження | messages | Завантажую повідомлення з робочого чату… |  |  | заголовок | наш |  |
| `inbox.messages.title_peretvoreno_zadacha_na` | Можливі задачі · inbox-rejected, успіх | messages | Перетворено — задача на дошці |  |  | заголовок | наш |  |
| `inbox.messages.msg_maket_kartky_tovaru` | Можливі задачі · inbox-rejected, успіх | messages | «Макет картки товару» тепер у колонці Tasks: Monolead · XP 60 · ~3 год. Посилання на повідомлення збережено в задачі. |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі, назва групи — задає користувач |  |
| `inbox.messages.btn_skasuvaty` | Можливі задачі · inbox-rejected, успіх | messages | Скасувати |  |  | кнопка | наш |  |
| `inbox.messages.btn_vidkryty_na_doshtsi` | Можливі задачі · inbox-rejected, успіх | messages | Відкрити на дошці |  |  | кнопка | наш | дія: на-дошку |
| `inbox.messages.title_dali_shche_2` | Можливі задачі · inbox-rejected, успіх | messages | Далі — ще 2 повідомлення · вибране без тексту |  |  | заголовок | наш |  |
| `inbox.messages.btn_art_dyrektor_10` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-rejected, успіх, inbox-title, базова | messages | Арт-директор · 10:05 «Треба буде ще іконку кошика в тому ж стилі, але не горить» |  |  | кнопка | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала, час із джерела |  |
| `inbox.messages.btn_rozrobnyk_11_20` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-rejected, успіх, inbox-title, базова | messages | Розробник · 11:20 лише скрін — без тексту |  |  | кнопка | змішаний — наш підпис + дані: час із джерела |  |
| `inbox.messages.msg_rozrobnyk_robochyi_chat` | Можливі задачі · inbox-rejected, успіх | messages | Розробник · робочий чат Monolead · сьогодні 11:20 |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела, назва групи — задає користувач |  |
| `inbox.messages.msg_skrin_ekrana_oplaty` | Можливі задачі · inbox-rejected, успіх | messages | скрін екрана оплати з повідомлення |  |  | повідомлення стану | наш | заглушка |
| `inbox.messages.label_nazva_zadachi` | Можливі задачі · inbox-rejected, успіх | messages | Назва задачі |  |  | підпис поля | наш |  |
| `inbox.messages.label_u_povidomlenni_tilky` | Можливі задачі · inbox-rejected, успіх | messages | У повідомленні тільки скрін — звір назву з ним |  |  | підпис поля | наш |  |
| `inbox.messages.btn_vidkhylyty` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-rejected, успіх, inbox-title, базова | messages | Відхилити |  |  | кнопка | наш |  |
| `inbox.messages.btn_tse_zadacha` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-rejected, успіх, inbox-title, базова | messages | Це задача |  |  | кнопка | наш |  |
| `inbox.messages.btn_vidkryty_v_telegram` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-rejected, успіх, inbox-title, базова | messages | Відкрити в Telegram |  |  | кнопка | наш |  |
| `inbox.messages.title_3_povidomlennia_chekaiut` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | 3 повідомлення чекають розбору |  |  | заголовок | наш | назва: можливі-задачі |
| `inbox.messages.msg_vybery_povidomlennia_zliva` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | Вибери повідомлення зліва — праворуч воно повністю і видно, якою задачею стане. «Це задача» додає його на дошку на місці. |  |  | повідомлення стану | наш |  |
| `inbox.messages.btn_prodzhekt_menedzher_07` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | Проджект-менеджер · 07:40 «Можеш глянути макет картки товару до вечора?» |  |  | кнопка | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала, час із джерела |  |
| `inbox.messages.msg_prodzhekt_menedzher_robochyi` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | Проджект-менеджер · робочий чат Monolead · сьогодні 07:40 · чекає 2 год |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела, назва групи — задає користувач |  |
| `inbox.messages.msg_mozhesh_hlianuty_maket` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | «Можеш глянути макет картки товару до вечора?» |  |  | повідомлення стану | дані: цитата з Telegram, Trello або похвала |  |
| `inbox.messages.title_stane_zadacheiu` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | Стане задачею |  |  | заголовок | наш |  |
| `inbox.messages.msg_nazva_maket_kartky` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | Назва: Макет картки товару — з тексту повідомлення |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `inbox.messages.msg_hrupa_monolead` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | Група: Monolead |  |  | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `inbox.messages.msg_xp_20_40` | Можливі задачі · inbox-convert, inbox-duplicate, inbox-title, базова | messages | XP: 20 · 40 · 60 — CRM пропонує за схожими задачами і часом, вибрано 60 (~3 год) |  |  | повідомлення стану | наш |  |
| `inbox-convert.state.title_peretvoryty_na_zadachu` | Можливі задачі · inbox-convert | state | Перетворити на задачу |  |  | заголовок | наш |  |
| `inbox-convert.state.label_nazva` | Можливі задачі · inbox-convert | state | Назва |  |  | підпис поля | наш |  |
| `inbox-convert.state.label_maket_kartky_tovaru` | Можливі задачі · inbox-convert | state | Макет картки товару |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `inbox-convert.state.btn_genesis` | Можливі задачі · inbox-convert | state | Genesis |  |  | кнопка | дані: назва групи — задає користувач |  |
| `inbox-convert.state.btn_monolead` | Можливі задачі · inbox-convert | state | Monolead |  |  | кнопка | дані: назва групи — задає користувач |  |
| `inbox-convert.state.btn_osobyste` | Можливі задачі · inbox-convert | state | Особисте |  |  | кнопка | наш |  |
| `inbox-convert.state.btn_xp_20` | Можливі задачі · inbox-convert | state | XP 20 |  |  | кнопка | дані: число з даних |  |
| `inbox-convert.state.btn_xp_40` | Можливі задачі · inbox-convert | state | XP 40 |  |  | кнопка | дані: число з даних |  |
| `inbox-convert.state.btn_xp_60` | Можливі задачі · inbox-convert | state | XP 60 |  |  | кнопка | дані: число з даних |  |
| `inbox-convert.state.btn_svoie` | Можливі задачі · inbox-convert | state | своє |  |  | кнопка | наш |  |
| `inbox-convert.state.msg_xp_60_iak` | Можливі задачі · inbox-convert | state | XP 60 — як у схожої задачі «Макет кошика» (~3 год). |  |  | повідомлення стану | наш |  |
| `inbox-convert.state.btn_stvoryty_zadachu` | Можливі задачі · inbox-convert | state | Створити задачу |  |  | кнопка | наш |  |
| `inbox-convert-error.state.title_ne_vdalosia_stvoryty` | Можливі задачі · inbox-convert-error | state | Не вдалося створити задачу |  |  | заголовок | наш |  |
| `inbox-convert-error.state.msg_nemaie_ziednannia_povidomlenni` | Можливі задачі · inbox-convert-error | state | Немає зʼєднання. Повідомлення лишилось у «Нових», нічого не загубилось. |  |  | повідомлення стану | наш |  |
| `inbox-convert-error.state.btn_sprobuvaty_shche` | Можливі задачі · inbox-convert-error | state | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `inbox-convert-error.state.btn_nazad` | Можливі задачі · inbox-convert-error | state | Назад |  |  | кнопка | наш | дія: назад |
| `inbox-duplicate.state.title_taka_zadacha_vzhe` | Можливі задачі · inbox-duplicate | state | Така задача вже є на дошці |  |  | заголовок | наш |  |
| `inbox-duplicate.state.msg_skhozhe_na_maket` | Можливі задачі · inbox-duplicate | state | Схоже на «Макет картки товару» (Monolead, Tasks). |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі, назва групи — задає користувач |  |
| `inbox-duplicate.state.btn_vidkryty_zadachu` | Можливі задачі · inbox-duplicate | state | Відкрити задачу |  |  | кнопка | наш |  |
| `inbox-duplicate.state.btn_vse_odno_stvoryty` | Можливі задачі · inbox-duplicate | state | Все одно створити |  |  | кнопка | наш |  |
| `inbox-rejected.state.title_vidkhyleno` | Можливі задачі · inbox-rejected | state | Відхилено |  |  | заголовок | наш |  |
| `inbox-rejected.state.msg_povidomlennia_pereneseno_u` | Можливі задачі · inbox-rejected | state | Повідомлення перенесено у «Відхилені» — там його можна повернути. |  |  | повідомлення стану | наш |  |
| `inbox-rejected.state.btn_skasuvaty` | Можливі задачі · inbox-rejected | state | Скасувати |  |  | кнопка | наш |  |
| `inbox-rejected.state.btn_dali` | Можливі задачі · inbox-rejected | state | Далі |  |  | кнопка | наш |  |
| `inbox-title.state.title_iak_nazvaty_zadachu` | Можливі задачі · inbox-title | state | Як назвати задачу? |  |  | заголовок | наш |  |
| `inbox-title.state.label_nazva_zadachi` | Можливі задачі · inbox-title | state | Назва задачі |  |  | підпис поля | наш |  |
| `inbox-title.state.label_tekst_povidomlennia_lyshytsia` | Можливі задачі · inbox-title | state | Текст повідомлення лишиться в описі задачі. |  |  | підпис поля | наш |  |
| `inbox-title.state.btn_dali` | Можливі задачі · inbox-title | state | Далі |  |  | кнопка | наш |  |
| `day.done.title_sohodni_zakrytykh_zadach` | Підсумок дня · порожній | done | Сьогодні закритих задач немає — але день не порожній |  |  | заголовок | наш |  |
| `day.done.msg_chas_pishov_na` | Підсумок дня · порожній | done | Час пішов на роботу і прохання. Хочеш закрити день маленькою задачею? |  |  | повідомлення стану | наш |  |
| `day.done.title_zapysatysia_do_stomatoloha` | Підсумок дня · порожній | done | Записатися до стоматолога |  |  | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `day.done.label_xp_5` | Підсумок дня · порожній | done | XP 5 |  |  | підпис поля | дані: число з даних |  |
| `day.done.label_osobyste_likar` | Підсумок дня · порожній | done | Особисте · лікар |  |  | підпис поля | наш |  |
| `day.done.label_15_khv` | Підсумок дня · порожній | done | ~15 хв |  |  | підпис поля | дані: число з даних |  |
| `day.done.btn_vziaty_malenku_zadachu` | Підсумок дня · порожній | done | Взяти маленьку задачу |  |  | кнопка | наш |  |
| `day.done.title_ne_vdalosia_porakhuvaty` | Підсумок дня · помилка | done | Не вдалося порахувати підсумок |  |  | заголовок | наш |  |
| `day.done.msg_ne_otrymav_zakryti` | Підсумок дня · помилка | done | Не отримав закриті задачі й записи часу за сьогодні. Задачі на дошці на місці — нічого не втрачено. |  |  | повідомлення стану | наш |  |
| `day.done.btn_sprobuvaty_shche` | Підсумок дня · помилка | done | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `day.done.btn_nazad_na_doshku` | Підсумок дня · помилка | done | Назад на дошку |  |  | кнопка | наш | дія: на-дошку |
| `day.done.title_rakhuiu_xp_za` | Підсумок дня · завантаження | done | Рахую XP за день… |  |  | заголовок | наш |  |
| `day.done.msg_2` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | 2 |  |  | повідомлення стану | дані: число з даних |  |
| `day.done.label_zadachi_zakryto_sohodni` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | задачі закрито сьогодні · +45 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `day.done.title_2_zadachi_zakryto` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | 2 задачі закрито сьогодні · +45 XP |  |  | заголовок | змішаний — наш підпис + дані: число з даних |  |
| `day.done.label_zadacha` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | Задача |  |  | підпис поля | наш |  |
| `day.done.label_hrupa` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | Група |  |  | підпис поля | наш |  |
| `day.done.label_xp` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | XP |  |  | підпис поля | наш |  |
| `day.done.btn_storinka_404` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | Сторінка 404 |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `day.done.msg_genesis` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | Genesis |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `day.done.msg_30` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | +30 |  |  | повідомлення стану | наш |  |
| `day.done.btn_post_dlia_kanalu` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | Пост для каналу |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `day.done.msg_monolead` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | Monolead |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `day.done.msg_15` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | done | +15 |  |  | повідомлення стану | наш |  |
| `day.header.title_pidsumok_dnia` | Підсумок дня · порожній, помилка, завантаження, успіх, day-wrap-error, day-wrap, базова | header | Підсумок дня *(прихований заголовок)* |  |  | заголовок | наш | назва: підсумок-дня |
| `day.header.btn_usi` | Підсумок дня · порожній, помилка, завантаження, успіх, day-wrap-error, day-wrap, базова | header | Усі |  |  | кнопка | наш |  |
| `day.header.btn_genesis` | Підсумок дня · порожній, помилка, завантаження, успіх, day-wrap-error, day-wrap, базова | header | Genesis |  |  | кнопка | дані: назва групи — задає користувач |  |
| `day.header.btn_monolead` | Підсумок дня · порожній, помилка, завантаження, успіх, day-wrap-error, day-wrap, базова | header | Monolead |  |  | кнопка | дані: назва групи — задає користувач |  |
| `day.header.btn_osobyste` | Підсумок дня · порожній, помилка, завантаження, успіх, day-wrap-error, day-wrap, базова | header | Особисте |  |  | кнопка | наш |  |
| `day.time.title_chas_xp_i` | Підсумок дня · порожній, помилка, завантаження, успіх, day-wrap-error, day-wrap, базова | time | Час, XP і похвали |  |  | заголовок | наш |  |
| `day.time.msg_chas_u_roboti` | Підсумок дня · порожній | time | Час у роботі: 3 год 20 хв, з них прохання — 1 год 10 хв (допомога програмісту з експортом SVG) |  |  | повідомлення стану | наш |  |
| `day.time.msg_zarobleno_0_xp` | Підсумок дня · порожній | time | Зароблено: 0 XP — XP приходить за закриті задачі |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `day.time.msg_pokhvala_diakuiu_shcho` | Підсумок дня · порожній | time | Похвала: «Дякую, що так швидко глянув експорт» · розробник у Telegram |  |  | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `day.time.btn_zberehty_pokhvalu` | Підсумок дня · порожній, успіх, day-wrap-error, day-wrap, базова | time | Зберегти похвалу |  |  | кнопка | наш |  |
| `day.time.msg_ziavliatsia_shchoino_pidsumok` | Підсумок дня · помилка | time | Зʼявляться, щойно підсумок порахується. |  |  | повідомлення стану | наш |  |
| `day.time.msg_maket_vohon_kliient` | Підсумок дня · успіх, day-wrap-error, day-wrap, базова | time | «Макет — вогонь» · клієнт у Telegram |  |  | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `day.wrap.title_rozbir_nezakrytoho_3` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Розбір незакритого: 3 задачі з плану |  |  | заголовок | наш |  |
| `day.wrap.label_zadacha` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Задача |  |  | підпис поля | наш |  |
| `day.wrap.label_hrupa` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Група |  |  | підпис поля | наш |  |
| `day.wrap.label_xp` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | XP |  |  | підпис поля | наш |  |
| `day.wrap.label_kudy` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Куди |  |  | підпис поля | наш |  |
| `day.wrap.msg_baner_dlia_email` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Банер для email-розсилки |  |  | повідомлення стану | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `day.wrap.msg_genesis` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Genesis |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `day.wrap.msg_40` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | 40 |  |  | повідомлення стану | дані: число з даних |  |
| `day.wrap.label_na_zavtra` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | На завтра |  |  | підпис поля | наш |  |
| `day.wrap.label_zniaty_z_planu` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Зняти з плану |  |  | підпис поля | наш |  |
| `day.wrap.msg_obkladynka_dlia_statti` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Обкладинка для статті в блог |  |  | повідомлення стану | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `day.wrap.msg_20` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | 20 |  |  | повідомлення стану | дані: число з даних |  |
| `day.wrap.msg_zapysatysia_do_stomatoloha` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Записатися до стоматолога |  |  | повідомлення стану | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `day.wrap.msg_osobyste` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Особисте |  |  | повідомлення стану | наш |  |
| `day.wrap.msg_5` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | 5 |  |  | повідомлення стану | дані: число з даних |  |
| `day.wrap.btn_zberehty_rozbir` | Підсумок дня · порожній, day-wrap-error, day-wrap, базова | wrap | Зберегти розбір |  |  | кнопка | наш |  |
| `day.wrap.msg_perenesene_stoiatyme_pershym` | Підсумок дня · порожній | wrap | Перенесене стоятиме першим у завтрашньому плані. Якщо не брати маленьку задачу — збережи план на завтра. |  |  | повідомлення стану | наш |  |
| `day.wrap.title_rozbir_nezakrytoho` | Підсумок дня · помилка, завантаження | wrap | Розбір незакритого |  |  | заголовок | наш |  |
| `day.wrap.msg_stane_dostupnym_pislia` | Підсумок дня · помилка | wrap | Стане доступним після підсумку. |  |  | повідомлення стану | наш |  |
| `day.wrap.title_plan_na_zavtra` | Підсумок дня · успіх | wrap | План на завтра збережено |  |  | заголовок | наш |  |
| `day.wrap.msg_na_zavtra_pershymy` | Підсумок дня · успіх | wrap | На завтра, першими в плані: Банер для email-розсилки (40 XP), Обкладинка для статті в блог (20 XP) |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних |  |
| `day.wrap.msg_zniato_z_planu` | Підсумок дня · успіх | wrap | Знято з плану: Записатися до стоматолога — лишилась на дошці в Tasks |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `day.wrap.msg_den_ne_darma` | Підсумок дня · успіх | wrap | День не дарма: 2 задачі закрито, +45 XP, 1 год 50 хв у роботі. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `day.wrap.btn_na_doshku` | Підсумок дня · успіх | wrap | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `day.wrap.btn_zminyty_rozbir` | Підсумок дня · успіх | wrap | Змінити розбір |  |  | кнопка | наш |  |
| `day.wrap.msg_perenesene_stoiatyme_pershym_2` | Підсумок дня · day-wrap-error, day-wrap, базова | wrap | Перенесене стоятиме першим у завтрашньому плані. |  |  | повідомлення стану | наш |  |
| `day-wrap.state.title_shcho_robymo_z` | Підсумок дня · day-wrap | state | Що робимо з незакритим? |  |  | заголовок | наш |  |
| `day-wrap.state.label_zadacha` | Підсумок дня · day-wrap | state | Задача |  |  | підпис поля | наш |  |
| `day-wrap.state.label_shcho_dali` | Підсумок дня · day-wrap | state | Що далі |  |  | підпис поля | наш |  |
| `day-wrap.state.msg_ikonky_dlia_mobilnoho` | Підсумок дня · day-wrap | state | Іконки для мобільного меню · XP 100 |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `day-wrap.state.label_na_zavtra` | Підсумок дня · day-wrap | state | На завтра |  |  | підпис поля | наш |  |
| `day-wrap.state.label_zniaty_z_planu` | Підсумок дня · day-wrap | state | Зняти з плану |  |  | підпис поля | наш |  |
| `day-wrap.state.msg_baner_dlia_email` | Підсумок дня · day-wrap | state | Банер для email-розсилки · XP 40 |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `day-wrap.state.btn_zberehty_plan_na` | Підсумок дня · day-wrap | state | Зберегти план на завтра |  |  | кнопка | наш |  |
| `day-wrap-error.state.title_perenesennia_ne_zberezheno` | Підсумок дня · day-wrap-error | state | Перенесення не збережено |  |  | заголовок | наш |  |
| `day-wrap-error.state.msg_ne_vdalosia_zberehty` | Підсумок дня · day-wrap-error | state | Не вдалося зберегти план на завтра. Вибір лишився у формі. |  |  | повідомлення стану | наш |  |
| `day-wrap-error.state.btn_sprobuvaty_shche` | Підсумок дня · day-wrap-error | state | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `day-wrap-error.state.btn_nazad` | Підсумок дня · day-wrap-error | state | Назад |  |  | кнопка | наш | дія: назад |
| `rewards.header.title_nahorody_i_tsili` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, завантаження, rewards-progress, успіх, базова | header | Нагороди і цілі *(прихований заголовок)* |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.header.btn_achivky_i_stina` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, завантаження, rewards-progress, успіх, базова | header | Ачівки і Стіна пошани |  |  | кнопка | наш | назва: мотивація |
| `rewards.header.btn_pokhvaly` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, завантаження, rewards-progress, успіх, базова | header | Похвали |  |  | кнопка | наш |  |
| `rewards.list.title_dodai_svoiu_pershu` | Нагороди і цілі · порожній | list | Додай свою першу нагороду |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.list.msg_nahoroda_tse_te` | Нагороди і цілі · порожній | list | Нагорода — це те, що ти купиш собі за зароблені XP. Наприклад: |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `rewards.list.msg_kava_v_uliublenii` | Нагороди і цілі · порожній | list | Кава в улюбленій кавʼярні — 100 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_kvytok_u_kino` | Нагороди і цілі · порожній | list | Квиток у кіно — 300 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_novi_navushnyky_1000` | Нагороди і цілі · порожній | list | Нові навушники — 1000 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_u_tebe_vzhe` | Нагороди і цілі · порожній | list | У тебе вже є 240 XP — на першу нагороду може вистачити одразу. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних | назва: нагороди-бажання |
| `rewards.list.btn_stvoryty_zaraz` | Нагороди і цілі · порожній | list | Створити зараз |  |  | кнопка | наш |  |
| `rewards.list.btn_piznishe` | Нагороди і цілі · порожній | list | Пізніше |  |  | кнопка | наш |  |
| `rewards.list.title_nahorod_shche_nemaie` | Нагороди і цілі · rewards-claim-error, помилка | list | Нагород ще немає |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.list.msg_pislia_zberezhennia_nahoroda` | Нагороди і цілі · rewards-claim-error, помилка | list | Після збереження нагорода зʼявиться тут з ціною і прогресом: скільки XP лишилось і приблизно скільки днів. |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `rewards.list.btn_vypravyty_nazvu_i` | Нагороди і цілі · rewards-claim-error, помилка | list | Виправити назву і ціну |  |  | кнопка | наш |  |
| `rewards.list.title_moi_nahorody` | Нагороди і цілі · завантаження | list | Мої нагороди |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.list.title_nahorodu_otrymano` | Нагороди і цілі · успіх | list | Нагороду отримано |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.list.title_kava_v_uliublenii` | Нагороди і цілі · успіх | list | «Кава в улюбленій кавʼярні» отримано |  |  | заголовок | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `rewards.list.msg_sviatkuvannia_konfeti_i` | Нагороди і цілі · успіх | list | святкування — конфеті й анімація отримання |  |  | повідомлення стану | наш | заглушка |
| `rewards.list.msg_spysano_100_xp` | Нагороди і цілі · успіх | list | Списано −100 XP. Баланс: з 240 до 140 XP. Ти це заробив — смачної кави! |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних | тон: оклик |
| `rewards.list.btn_nazad_do_nahorod` | Нагороди і цілі · успіх | list | Назад до нагород |  |  | кнопка | наш | назва: нагороди-бажання, дія: назад |
| `rewards.list.btn_na_doshku` | Нагороди і цілі · успіх | list | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `rewards.list.title_dali_na_cherzi` | Нагороди і цілі · успіх | list | Далі на черзі |  |  | заголовок | наш |  |
| `rewards.list.title_kvytok_u_kino` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, успіх, базова | list | Квиток у кіно |  |  | заголовок | наш |  |
| `rewards.list.label_tsina_300_xp` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, успіх, базова | list | Ціна 300 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.label_ie_140_z` | Нагороди і цілі · успіх | list | Є 140 з 300 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_lyshylos_160_xp` | Нагороди і цілі · успіх | list | Лишилось 160 XP · приблизно 4 дні |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_shche_trokhy_zakryi` | Нагороди і цілі · успіх | list | Ще трохи — закрий кілька задач |  |  | повідомлення стану | наш |  |
| `rewards.list.title_novi_navushnyky` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, успіх, базова | list | Нові навушники |  |  | заголовок | наш |  |
| `rewards.list.label_tsina_1000_xp` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, успіх, базова | list | Ціна 1000 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.label_ie_140_z_2` | Нагороди і цілі · успіх | list | Є 140 з 1000 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_lyshylos_860_xp` | Нагороди і цілі · успіх | list | Лишилось 860 XP · приблизно 22 дні |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.btn_zminyty_tsinu_abo` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, успіх, базова | list | Змінити ціну або додати проміжну |  |  | кнопка | наш | дія: ціна |
| `rewards.list.title_3_nahorody_na` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | 3 нагороди · на 1 вже вистачає XP |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.list.title_kava_v_uliublenii_2` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Кава в улюбленій кавʼярні |  |  | заголовок | наш |  |
| `rewards.list.label_tsina_100_xp` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Ціна 100 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.label_ie_100_z` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Є 100 з 100 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_mozhna_otrymaty` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Можна отримати |  |  | повідомлення стану | наш |  |
| `rewards.list.btn_otrymaty` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Отримати |  |  | кнопка | наш |  |
| `rewards.list.label_ie_240_z` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Є 240 з 300 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_lyshylos_60_xp` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Лишилось 60 XP · приблизно 2 дні |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_shche_trokhy_zakryi_2` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Ще трохи — закрий пару задач |  |  | повідомлення стану | наш |  |
| `rewards.list.label_ie_240_z_2` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Є 240 з 1000 XP |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_lyshylos_760_xp` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Лишилось 760 XP · приблизно 19 днів |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.list.msg_daleko_mozhna_znyzyty` | Нагороди і цілі · rewards-catalog, rewards-edit, rewards-progress, базова | list | Далеко? Можна знизити ціну або поставити проміжну нагороду на 500 XP. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних | назва: нагороди-бажання |
| `rewards.new.title_dodaty_nahorodu` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, завантаження, rewards-progress, успіх, базова | new | Додати нагороду |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards.new.btn_vybraty_z_katalohu` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | new | Вибрати з каталогу бажань |  |  | кнопка | наш | назва: нагороди-бажання, дія: каталог |
| `rewards.new.msg_iak_100_xp` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, завантаження, rewards-progress, успіх, базова | new | Як «100 XP — купую собі X». Ціну ставиш сам — CRM підказує її за середнім XP на день. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards.new.label_nazva` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | new | Назва |  |  | підпис поля | наш |  |
| `rewards.new.label_tsina_v_xp` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | new | Ціна в XP |  |  | підпис поля | наш |  |
| `rewards.new.label_zaraz_u_tebe` | Нагороди і цілі · rewards-catalog, rewards-edit, порожній, rewards-progress, успіх, базова | new | Зараз у тебе 240 XP, у середньому ~40 XP на день [?]. 200 XP — це приблизно 5 днів роботи. |  |  | підпис поля | змішаний — наш підпис + дані: число з даних | заглушка |
| `rewards.new.btn_zberehty` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | new | Зберегти |  |  | кнопка | наш |  |
| `rewards.new.btn_ochystyty` | Нагороди і цілі · rewards-catalog, rewards-edit, порожній, rewards-progress, успіх, базова | new | Очистити |  |  | кнопка | наш |  |
| `rewards.new.msg_potribni_nazva_i` | Нагороди і цілі · rewards-claim-error, помилка | new | Потрібні назва і ціна більше 0. Заповни обидва поля й збережи ще раз. |  |  | повідомлення стану | наш |  |
| `rewards.new.label_nazva_porozhnia_napyshy` | Нагороди і цілі · rewards-claim-error, помилка | new | Назва порожня — напиши, що купиш собі |  |  | підпис поля | наш |  |
| `rewards.new.label_0` | Нагороди і цілі · rewards-claim-error, помилка | new | 0 |  |  | підпис поля | дані: введене користувачем |  |
| `rewards.new.label_tsina_maie_buty` | Нагороди і цілі · rewards-claim-error, помилка | new | Ціна має бути більше 0. Зараз у тебе 240 XP, у середньому ~40 XP на день [?]. |  |  | підпис поля | змішаний — наш підпис + дані: число з даних | заглушка |
| `rewards.new.btn_skasuvaty` | Нагороди і цілі · rewards-claim-error, помилка | new | Скасувати |  |  | кнопка | наш |  |
| `rewards.wallet.title_hamanets_xp` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | wallet | Гаманець XP |  |  | заголовок | наш |  |
| `rewards.wallet.msg_sohodni_45_xp` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, базова | wallet | Сьогодні: +45 XP — «Сторінка 404» (30 XP) і «Пост для каналу» (15 XP) |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних |  |
| `rewards.wallet.msg_u_serednomu_40` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | wallet | У середньому: ~40 XP на день за останні 14 днів [?] |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних | заглушка |
| `rewards.wallet.btn_zvidky_xp_pidsumok` | Нагороди і цілі · rewards-catalog, rewards-claim-error, rewards-edit, порожній, помилка, rewards-progress, успіх, базова | wallet | Звідки XP — Підсумок дня |  |  | кнопка | наш | назва: підсумок-дня |
| `rewards.wallet.title_rakhuiu_balans_xp` | Нагороди і цілі · завантаження | wallet | Рахую баланс XP |  |  | заголовок | наш |  |
| `rewards.wallet.msg_shchoino_100_xp` | Нагороди і цілі · успіх | wallet | Щойно: −100 XP за «Кава в улюбленій кавʼярні» · було 240 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала, число з даних |  |
| `rewards.wallet.msg_sohodni_zarobleno_45` | Нагороди і цілі · успіх | wallet | Сьогодні зароблено: +45 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `rewards-catalog.state.title_dodaty_nahorodu_z` | Нагороди і цілі · rewards-catalog | state | Додати нагороду з каталогу бажань |  |  | заголовок | наш | назва: нагороди-бажання |
| `rewards-catalog.state.msg_15_hotovykh_variantiv` | Нагороди і цілі · rewards-catalog | state | 15 готових варіантів у 5 категоріях — або допиши своє. |  |  | повідомлення стану | наш |  |
| `rewards-catalog.state.btn_vidkryty_kataloh_bazhan` | Нагороди і цілі · rewards-catalog | state | Відкрити каталог бажань |  |  | кнопка | наш | назва: нагороди-бажання, дія: каталог |
| `rewards-claim-error.state.title_xp_ne_spysano` | Нагороди і цілі · rewards-claim-error | state | XP не списано |  |  | заголовок | наш |  |
| `rewards-claim-error.state.msg_ne_vdalosia_otrymaty` | Нагороди і цілі · rewards-claim-error | state | Не вдалося отримати нагороду. XP лишились у гаманці, нагорода й далі доступна. |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `rewards-claim-error.state.btn_sprobuvaty_shche` | Нагороди і цілі · rewards-claim-error | state | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `rewards-claim-error.state.btn_nazad` | Нагороди і цілі · rewards-claim-error | state | Назад |  |  | кнопка | наш | дія: назад |
| `rewards-edit.state.title_zminyty_tsinu_abo` | Нагороди і цілі · rewards-edit | state | Змінити ціну або додати проміжну |  |  | заголовок | наш |  |
| `rewards-edit.state.label_tsina_navushnyky_xp` | Нагороди і цілі · rewards-edit | state | Ціна «Навушники», XP |  |  | підпис поля | наш |  |
| `rewards-edit.state.label_300` | Нагороди і цілі · rewards-edit | state | 300 |  |  | підпис поля | дані: введене користувачем |  |
| `rewards-edit.state.label_8_dniv_za` | Нагороди і цілі · rewards-edit | state | ≈ 8 днів за твоїм темпом ~40 XP на день. |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `rewards-edit.state.label_promizhna_nahoroda` | Нагороди і цілі · rewards-edit | state | Проміжна нагорода |  |  | підпис поля | наш | назва: нагороди-бажання |
| `rewards-edit.state.label_kava_v_uliublenii` | Нагороди і цілі · rewards-edit | state | Кава в улюбленій кавʼярні · 80 XP |  |  | підпис поля | дані: введене користувачем |  |
| `rewards-edit.state.btn_zberehty` | Нагороди і цілі · rewards-edit | state | Зберегти |  |  | кнопка | наш |  |
| `rewards-progress.state.title_navushnyky_lyshylos_60` | Нагороди і цілі · rewards-progress | state | Навушники: лишилось 60 XP |  |  | заголовок | змішаний — наш підпис + дані: число з даних |  |
| `rewards-progress.state.msg_2_dni_za` | Нагороди і цілі · rewards-progress | state | ≈ 2 дні за твоїм темпом ~40 XP на день [?]. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних | заглушка |
| `rewards-progress.state.btn_nahoroda_nadto_daleko` | Нагороди і цілі · rewards-progress | state | Нагорода надто далеко? Змінити |  |  | кнопка | наш | назва: нагороди-бажання, дія: ціна |
| `rewards-progress.state.btn_na_doshku` | Нагороди і цілі · rewards-progress | state | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `trophies.achievements.title_shche_nemaie_otrymanykh` | Ачівки і Стіна пошани · порожній | achievements | Ще немає отриманих ачівок |  |  | заголовок | наш |  |
| `trophies.achievements.msg_iliustratsiia_achivky_shche` | Ачівки і Стіна пошани · порожній, базова | achievements | ілюстрація ачівки (ще закрита) |  |  | повідомлення стану | наш | заглушка |
| `trophies.achievements.title_naiblyzhcha_10_zadach` | Ачівки і Стіна пошани · порожній | achievements | Найближча: «10 задач за тиждень» |  |  | заголовок | наш |  |
| `trophies.achievements.msg_umova_zakryty_10` | Ачівки і Стіна пошани · порожній, базова | achievements | Умова: закрити 10 задач за один тиждень |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_tsoho_tyzhnia_vzhe` | Ачівки і Стіна пошани · порожній | achievements | Цього тижня вже 7 з 10 — лишилось закрити 3 задачі. Почни з маленької, наприклад «Записатися до стоматолога» (5 XP, ~15 хв). |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі, число з даних |  |
| `trophies.achievements.btn_do_doshky` | Ачівки і Стіна пошани · порожній | achievements | До дошки |  |  | кнопка | наш | дія: на-дошку |
| `trophies.achievements.msg_dali_pershyi_approve` | Ачівки і Стіна пошани · порожній | achievements | Далі: «Перший approve» — доведи задачу до Approved |  |  | повідомлення стану | наш | назва: апрув |
| `trophies.achievements.msg_dali_nichna_sova` | Ачівки і Стіна пошани · порожній | achievements | Далі: «Нічна сова» — закрий задачу після 23:00 [?] |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела | заглушка |
| `trophies.achievements.title_strik_shche_ne` | Ачівки і Стіна пошани · порожній | achievements | Стрік ще не почався |  |  | заголовок | наш | назва: стрік |
| `trophies.achievements.msg_pn` | Ачівки і Стіна пошани · порожній, базова | achievements | Пн |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_vt` | Ачівки і Стіна пошани · порожній, базова | achievements | Вт |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_sr` | Ачівки і Стіна пошани · порожній, базова | achievements | Ср |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_cht` | Ачівки і Стіна пошани · порожній, базова | achievements | Чт |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_pt` | Ачівки і Стіна пошани · порожній, базова | achievements | Пт |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_sb` | Ачівки і Стіна пошани · порожній, базова | achievements | Сб |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_nd` | Ачівки і Стіна пошани · порожній, базова | achievements | Нд |  |  | повідомлення стану | наш |  |
| `trophies.achievements.msg_1` | Ачівки і Стіна пошани · порожній, базова | achievements | 1 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_2` | Ачівки і Стіна пошани · порожній, базова | achievements | 2 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_3` | Ачівки і Стіна пошани · порожній, базова | achievements | 3 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_4` | Ачівки і Стіна пошани · порожній, базова | achievements | 4 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_5` | Ачівки і Стіна пошани · порожній, базова | achievements | 5 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_6` | Ачівки і Стіна пошани · порожній, базова | achievements | 6 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_7` | Ачівки і Стіна пошани · порожній, базова | achievements | 7 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_8` | Ачівки і Стіна пошани · порожній, базова | achievements | 8 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_9` | Ачівки і Стіна пошани · порожній, базова | achievements | 9 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_10` | Ачівки і Стіна пошани · порожній, базова | achievements | 10 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_11` | Ачівки і Стіна пошани · порожній, базова | achievements | 11 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_12` | Ачівки і Стіна пошани · порожній, базова | achievements | 12 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_13` | Ачівки і Стіна пошани · порожній, базова | achievements | 13 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_14` | Ачівки і Стіна пошани · порожній, базова | achievements | 14 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_15` | Ачівки і Стіна пошани · порожній, базова | achievements | 15 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_16` | Ачівки і Стіна пошани · порожній, базова | achievements | 16 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_17` | Ачівки і Стіна пошани · порожній, базова | achievements | 17 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_18` | Ачівки і Стіна пошани · порожній, базова | achievements | 18 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_19` | Ачівки і Стіна пошани · порожній, базова | achievements | 19 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_20` | Ачівки і Стіна пошани · порожній, базова | achievements | 20 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_21` | Ачівки і Стіна пошани · порожній, базова | achievements | 21 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_22` | Ачівки і Стіна пошани · порожній, базова | achievements | 22 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_23` | Ачівки і Стіна пошани · порожній, базова | achievements | 23 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_24` | Ачівки і Стіна пошани · порожній, базова | achievements | 24 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_25` | Ачівки і Стіна пошани · порожній, базова | achievements | 25 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_26` | Ачівки і Стіна пошани · порожній, базова | achievements | 26 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_27` | Ачівки і Стіна пошани · порожній, базова | achievements | 27 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_28` | Ачівки і Стіна пошани · порожній, базова | achievements | 28 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_29` | Ачівки і Стіна пошани · порожній, базова | achievements | 29 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_30` | Ачівки і Стіна пошани · порожній, базова | achievements | 30 |  |  | повідомлення стану | дані: число з даних |  |
| `trophies.achievements.msg_strik_pochnetsia_z` | Ачівки і Стіна пошани · порожній | achievements | Стрік почнеться з першого дня, коли закриєш усе з плану. Стрік дає XP (CLAUDE.md §6). |  |  | повідомлення стану | наш | назва: стрік |
| `trophies.achievements.title_achivky` | Ачівки і Стіна пошани · помилка | achievements | Ачівки |  |  | заголовок | наш |  |
| `trophies.achievements.msg_ne_vdalosia_zavantazhyty` | Ачівки і Стіна пошани · помилка | achievements | Не вдалося завантажити ачівки і відзнаки. Отримане нікуди не зникло — спробуй ще раз. |  |  | повідомлення стану | наш |  |
| `trophies.achievements.btn_sprobuvaty_shche` | Ачівки і Стіна пошани · помилка | achievements | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `trophies.achievements.btn_nazad_do_nahorod` | Ачівки і Стіна пошани · помилка | achievements | Назад до нагород |  |  | кнопка | наш | назва: нагороди-бажання, дія: назад |
| `trophies.achievements.title_zavantazhuiu_achivky` | Ачівки і Стіна пошани · завантаження | achievements | Завантажую ачівки |  |  | заголовок | наш |  |
| `trophies.achievements.msg_kalendar_striku` | Ачівки і Стіна пошани · завантаження | achievements | календар стріку |  |  | повідомлення стану | наш | назва: стрік, заглушка |
| `trophies.achievements.title_otrymano_2_z` | Ачівки і Стіна пошани · базова | achievements | Отримано 2 з 3 |  |  | заголовок | змішаний — наш підпис + дані: число з даних |  |
| `trophies.achievements.msg_iliustratsiia_achivky` | Ачівки і Стіна пошани · базова | achievements | ілюстрація ачівки |  |  | повідомлення стану | наш | заглушка |
| `trophies.achievements.title_pershyi_approve` | Ачівки і Стіна пошани · базова | achievements | Перший approve |  |  | заголовок | наш | назва: апрув |
| `trophies.achievements.msg_umova_persha_zadacha` | Ачівки і Стіна пошани · базова | achievements | Умова: перша задача дійшла до Approved |  |  | повідомлення стану | наш | назва: апрув |
| `trophies.achievements.msg_otrymano_3_lystopada` | Ачівки і Стіна пошани · базова | achievements | Отримано · 3 листопада |  |  | повідомлення стану | наш |  |
| `trophies.achievements.title_nichna_sova` | Ачівки і Стіна пошани · базова | achievements | Нічна сова |  |  | заголовок | наш |  |
| `trophies.achievements.msg_umova_zakryty_zadachu` | Ачівки і Стіна пошани · базова | achievements | Умова: закрити задачу після 23:00 [?] |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела | заглушка |
| `trophies.achievements.msg_otrymano_12_lystopada` | Ачівки і Стіна пошани · базова | achievements | Отримано · 12 листопада |  |  | повідомлення стану | наш |  |
| `trophies.achievements.title_10_zadach_za` | Ачівки і Стіна пошани · базова | achievements | 10 задач за тиждень |  |  | заголовок | наш |  |
| `trophies.achievements.msg_shche_ni_tsoho` | Ачівки і Стіна пошани · базова | achievements | Ще ні · цього тижня 7 з 10 — лишилось 3 задачі |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `trophies.achievements.btn_shcho_nablyzhaie_achivky` | Ачівки і Стіна пошани · базова | achievements | Що наближає ачівки — Підсумок дня |  |  | кнопка | наш | назва: підсумок-дня |
| `trophies.achievements.title_strik_5_dniv` | Ачівки і Стіна пошани · базова | achievements | Стрік: 5 днів поспіль · листопад |  |  | заголовок | наш | назва: стрік |
| `trophies.achievements.msg_temnyi_den_use` | Ачівки і Стіна пошани · базова | achievements | Темний день — усе з плану закрито. Стрік дає XP (CLAUDE.md §6). |  |  | повідомлення стану | наш | назва: стрік |
| `trophies.header.title_achivky_i_stina` | Ачівки і Стіна пошани · порожній, помилка, завантаження, базова | header | Ачівки і Стіна пошани *(прихований заголовок)* |  |  | заголовок | наш | назва: мотивація |
| `trophies.header.btn_nahorody_i_tsili` | Ачівки і Стіна пошани · порожній, помилка, завантаження, базова | header | Нагороди і цілі |  |  | кнопка | наш | назва: нагороди-бажання |
| `trophies.header.btn_pokhvaly` | Ачівки і Стіна пошани · порожній, помилка, завантаження, базова | header | Похвали |  |  | кнопка | наш |  |
| `trophies.wall.title_vidznak_shche_nemaie` | Ачівки і Стіна пошани · порожній | wall | Відзнак ще немає |  |  | заголовок | наш |  |
| `trophies.wall.msg_tut_zbyratymutsia_vidznaky` | Ачівки і Стіна пошани · порожній | wall | Тут збиратимуться відзнаки, які можна отримувати знову і знову, з лічильником: скільки разів отримано. |  |  | повідомлення стану | наш |  |
| `trophies.wall.msg_porozhnia_stina_poshany` | Ачівки і Стіна пошани · порожній | wall | порожня Стіна пошани — місце під відзнаки |  |  | повідомлення стану | наш | заглушка |
| `trophies.wall.btn_zarobyty_vidznaku_do` | Ачівки і Стіна пошани · порожній, помилка, базова | wall | Заробити відзнаку — до дошки |  |  | кнопка | наш | дія: на-дошку |
| `trophies.wall.title_stina_poshany` | Ачівки і Стіна пошани · помилка | wall | Стіна пошани |  |  | заголовок | наш |  |
| `trophies.wall.msg_stina_poshany_zavantazhytsia` | Ачівки і Стіна пошани · помилка | wall | Стіна пошани завантажиться разом з ачівками. |  |  | повідомлення стану | наш |  |
| `trophies.wall.msg_stina_poshany_nedostupna` | Ачівки і Стіна пошани · помилка | wall | Стіна пошани недоступна |  |  | повідомлення стану | наш | заглушка |
| `trophies.wall.title_zavantazhuiu_vidznaky` | Ачівки і Стіна пошани · завантаження | wall | Завантажую відзнаки |  |  | заголовок | наш |  |
| `trophies.wall.title_vidznaky_razom_7` | Ачівки і Стіна пошани · базова | wall | Відзнаки · разом 7 |  |  | заголовок | наш |  |
| `trophies.wall.msg_iliustratsiia_vidznaky` | Ачівки і Стіна пошани · базова | wall | ілюстрація відзнаки |  |  | повідомлення стану | наш | заглушка |
| `trophies.wall.title_apruv_z_pershoho` | Ачівки і Стіна пошани · базова | wall | Апрув з першого разу [?] 4 рази |  |  | заголовок | наш | назва: апрув, заглушка |
| `trophies.wall.msg_za_shcho_zadacha` | Ачівки і Стіна пошани · базова | wall | За що: задача пройшла In Review без правок |  |  | повідомлення стану | наш |  |
| `trophies.wall.msg_ostannii_raz_17` | Ачівки і Стіна пошани · базова | wall | Останній раз: 17 листопада, «Сторінка 404» |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `trophies.wall.title_vyruchyv_komandu_2` | Ачівки і Стіна пошани · базова | wall | Виручив команду [?] 2 рази |  |  | заголовок | наш | заглушка |
| `trophies.wall.msg_za_shcho_zakryto` | Ачівки і Стіна пошани · базова | wall | За що: закрито незаплановане прохання |  |  | повідомлення стану | наш |  |
| `trophies.wall.msg_ostannii_raz_14` | Ачівки і Стіна пошани · базова | wall | Останній раз: 14 листопада |  |  | повідомлення стану | наш |  |
| `trophies.wall.title_povnyi_den_bez` | Ачівки і Стіна пошани · базова | wall | Повний день без відволікань [?] 1 раз |  |  | заголовок | наш | заглушка |
| `trophies.wall.msg_za_shcho_zakryto_2` | Ачівки і Стіна пошани · базова | wall | За що: закрито все з плану дня |  |  | повідомлення стану | наш |  |
| `trophies.wall.msg_otrymano_10_lystopada` | Ачівки і Стіна пошани · базова | wall | Отримано: 10 листопада |  |  | повідомлення стану | наш |  |
| `trophies.wall.msg_spysok_vidznak_shche` | Ачівки і Стіна пошани · базова | wall | Список відзнак ще доповнюється [?]. |  |  | повідомлення стану | наш | заглушка |
| `praise.feed.title_zberezhy_pershu_pokhvalu` | Похвали · порожній | feed | Збережи першу похвалу |  |  | заголовок | наш |  |
| `praise.feed.msg_tut_zbyratymutsia_slova` | Похвали · порожній | feed | Тут збиратимуться слова, які хочеться перечитати: від клієнта, колеги чи команди. |  |  | повідомлення стану | наш |  |
| `praise.feed.msg_skopiiui_povidomlennia_z` | Похвали · порожній | feed | Скопіюй повідомлення з Telegram чи Trello або встав скрін через ⌘V — форма поруч. |  |  | повідомлення стану | наш |  |
| `praise.feed.msg_porozhnia_strichka_mistse` | Похвали · порожній | feed | порожня стрічка — місце під похвали |  |  | повідомлення стану | наш | заглушка |
| `praise.feed.btn_zberehty_pershu_pokhvalu` | Похвали · порожній | feed | Зберегти першу похвалу |  |  | кнопка | наш |  |
| `praise.feed.title_4_pokhvaly_nainovishi` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | 4 похвали · найновіші зверху |  |  | заголовок | наш |  |
| `praise.feed.msg_maket_vohon` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | «Макет — вогонь» |  |  | повідомлення стану | дані: цитата з Telegram, Trello або похвала |  |
| `praise.feed.btn_post_dlia_kanalu` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Пост для каналу |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `praise.feed.msg_kliient_telegram_17` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Клієнт · Telegram · 17 листопада · задача: Пост для каналу |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `praise.feed.msg_skrin_pokhvaly_komentar` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | скрін похвали — коментар у картці Trello |  |  | повідомлення стану | наш | заглушка |
| `praise.feed.btn_storinka_404` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Сторінка 404 |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `praise.feed.msg_prodzhekt_menedzher_trello` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Проджект-менеджер · Trello · 12 листопада · задача: Сторінка 404 |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `praise.feed.msg_diakuiu_shcho_vyruchyv` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | «Дякую, що виручив з експортом іконок — без тебе сиділи б до ночі» |  |  | повідомлення стану | дані: цитата з Telegram, Trello або похвала |  |
| `praise.feed.msg_rozrobnyk_usno_10` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Розробник · усно · 10 листопада · задача: без задачі |  |  | повідомлення стану | наш |  |
| `praise.feed.msg_baner_dlia_email` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | «Банер для email-розсилки — найкращий за весь квартал» |  |  | повідомлення стану | дані: назва задачі |  |
| `praise.feed.btn_baner_dlia_email` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Банер для email-розсилки |  |  | кнопка | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `praise.feed.msg_art_dyrektor_telegram` | Похвали · помилка, praise-file-error, praise-reading, praise-save-error, успіх, базова | feed | Арт-директор · Telegram · 3 листопада · задача: Банер для email-розсилки |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `praise.feed.title_zavantazhuiu_pokhvaly` | Похвали · завантаження, praise-saving | feed | Завантажую похвали |  |  | заголовок | наш |  |
| `praise.feed.label_shchoino_zberezheno` | Похвали · успіх | feed | Щойно збережено |  |  | підпис поля | наш |  |
| `praise.header.title_pokhvaly` | Похвали · порожній, помилка, praise-file-error, завантаження, praise-reading, praise-save-error, praise-saving, успіх, базова | header | Похвали *(прихований заголовок)* |  |  | заголовок | наш |  |
| `praise.header.btn_nahorody_i_tsili` | Похвали · порожній, помилка, praise-file-error, завантаження, praise-reading, praise-save-error, praise-saving, успіх, базова | header | Нагороди і цілі |  |  | кнопка | наш | назва: нагороди-бажання |
| `praise.header.btn_achivky_i_stina` | Похвали · порожній, помилка, praise-file-error, завантаження, praise-reading, praise-save-error, praise-saving, успіх, базова | header | Ачівки і Стіна пошани |  |  | кнопка | наш | назва: мотивація |
| `praise.new.title_zberehty_pokhvalu` | Похвали · порожній, помилка, praise-file-error, завантаження, praise-reading, praise-save-error, praise-saving, базова | new | Зберегти похвалу |  |  | заголовок | наш |  |
| `praise.new.label_tekst_pokhvaly` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Текст похвали |  |  | підпис поля | наш |  |
| `praise.new.label_skrin` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Скрін |  |  | підпис поля | наш |  |
| `praise.new.msg_vstav_skrin_z` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | встав скрін з буфера: ⌘V |  |  | повідомлення стану | наш | заглушка |
| `praise.new.label_abo_vybery_fail` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Або вибери файл. Достатньо тексту або скріна. |  |  | підпис поля | наш |  |
| `praise.new.label_zvidky` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Звідки |  |  | підпис поля | наш |  |
| `praise.new.label_telegram` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Telegram |  |  | підпис поля | наш |  |
| `praise.new.label_trello` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Trello |  |  | підпис поля | наш |  |
| `praise.new.label_usno` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Усно |  |  | підпис поля | наш |  |
| `praise.new.label_vid_koho` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Від кого |  |  | підпис поля | наш |  |
| `praise.new.label_zadacha` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Задача [?] |  |  | підпис поля | наш | заглушка |
| `praise.new.label_bez_zadachi` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Без задачі |  |  | підпис поля | наш |  |
| `praise.new.label_post_dlia_kanalu` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Пост для каналу |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `praise.new.label_storinka_404` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Сторінка 404 |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `praise.new.label_baner_dlia_email` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Банер для email-розсилки |  |  | підпис поля | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `praise.new.btn_zberehty` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Зберегти |  |  | кнопка | наш |  |
| `praise.new.btn_skasuvaty` | Похвали · порожній, помилка, praise-file-error, praise-reading, praise-save-error, базова | new | Скасувати |  |  | кнопка | наш |  |
| `praise.new.msg_dodai_tekst_abo` | Похвали · помилка, praise-file-error, praise-save-error | new | Додай текст або скрін. Без них похвалу нема що перечитувати. |  |  | повідомлення стану | наш |  |
| `praise.new.label_kliient` | Похвали · помилка, praise-file-error, praise-save-error | new | Клієнт |  |  | підпис поля | дані: введене користувачем |  |
| `praise.new.title_pokhvalu_zberezheno` | Похвали · успіх | new | Похвалу збережено |  |  | заголовок | наш |  |
| `praise.new.msg_sviatkuvannia_konfeti_i` | Похвали · успіх | new | святкування — конфеті й анімація збереження |  |  | повідомлення стану | наш | заглушка |
| `praise.new.msg_maket_vohon` | Похвали · успіх | new | «Макет — вогонь» |  |  | повідомлення стану | дані: цитата з Telegram, Trello або похвала |  |
| `praise.new.msg_kliient_telegram_zadacha` | Похвали · успіх | new | Клієнт · Telegram · задача «Пост для каналу» |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `praise.new.msg_pokhvalu_zberezheno_vona` | Похвали · успіх | new | Похвалу збережено. Вона вже в стрічці і в сьогоднішньому підсумку дня. |  |  | повідомлення стану | наш |  |
| `praise.new.btn_perechytaty_vsi` | Похвали · успіх | new | Перечитати всі |  |  | кнопка | наш |  |
| `praise.new.btn_na_doshku` | Похвали · успіх | new | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `praise-file-error.state.title_skrin_ne_zavantazhyvsia` | Похвали · praise-file-error | state | Скрін не завантажився |  |  | заголовок | наш |  |
| `praise-file-error.state.msg_fail_ne_zavantazhyvsia` | Похвали · praise-file-error | state | Файл не завантажився. Збережи похвалу текстом або спробуй ще раз. |  |  | повідомлення стану | наш |  |
| `praise-file-error.state.btn_sprobuvaty_shche` | Похвали · praise-file-error | state | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `praise-file-error.state.btn_zberehty_iak_tekst` | Похвали · praise-file-error | state | Зберегти як текст |  |  | кнопка | наш | дія: текстом |
| `praise-reading.state.title_maket_vohon` | Похвали · praise-reading | state | «Макет — вогонь» |  |  | заголовок | дані: цитата з Telegram, Trello або похвала |  |
| `praise-reading.state.msg_kliient_u_telegram` | Похвали · praise-reading | state | клієнт у Telegram · 14 листопада · до задачі «Сторінка 404» |  |  | повідомлення стану | змішаний — наш підпис + дані: назва задачі |  |
| `praise-reading.state.btn_poperednia` | Похвали · praise-reading | state | ← Попередня |  |  | кнопка | наш |  |
| `praise-reading.state.btn_nastupna` | Похвали · praise-reading | state | Наступна → |  |  | кнопка | наш |  |
| `praise-reading.state.btn_na_doshku` | Похвали · praise-reading | state | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `praise-save-error.state.title_ne_zberezheno_nemaie` | Похвали · praise-save-error | state | Не збережено — немає зʼєднання |  |  | заголовок | наш |  |
| `praise-save-error.state.msg_nemaie_ziednannia_chernetka` | Похвали · praise-save-error | state | Немає зʼєднання. Чернетка лишилась у формі, нічого не загубилось. |  |  | повідомлення стану | наш |  |
| `praise-save-error.state.btn_sprobuvaty_shche` | Похвали · praise-save-error | state | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `praise-saving.state.title_zberihaiu_pokhvalu` | Похвали · praise-saving | state | Зберігаю похвалу… |  |  | заголовок | наш |  |
| `praise-saving.state.msg_maket_vohon_kliient` | Похвали · praise-saving | state | «Макет — вогонь» · клієнт у Telegram |  |  | повідомлення стану | змішаний — наш підпис + дані: цитата з Telegram, Trello або похвала |  |
| `sources.groups.title_hrupy` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | Групи |  |  | заголовок | наш |  |
| `sources.groups.label_hrupa` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | Група |  |  | підпис поля | наш |  |
| `sources.groups.label_typ` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | Тип |  |  | підпис поля | наш |  |
| `sources.groups.label_dzherelo` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | Джерело |  |  | підпис поля | наш |  |
| `sources.groups.label_priorytet` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | Пріоритет |  |  | підпис поля | наш |  |
| `sources.groups.msg_osobyste` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | Особисте |  |  | повідомлення стану | наш |  |
| `sources.groups.msg_osobyste_2` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | особисте |  |  | повідомлення стану | наш |  |
| `sources.groups.msg_u_crm` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | у CRM |  |  | повідомлення стану | наш |  |
| `sources.groups.label_1` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | groups | 1 |  |  | підпис поля | дані: число з даних |  |
| `sources.groups.msg_hrupy_robit_ziavliatsia` | Групи і джерела · порожній | groups | Групи робіт зʼявляться, щойно підключиш Trello і Telegram. |  |  | повідомлення стану | наш |  |
| `sources.groups.btn_pidkliuchyty_trello_i` | Групи і джерела · порожній | groups | Підключити Trello — і зʼявиться група «Genesis» |  |  | кнопка | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `sources.groups.label_kolir_ta_ikonka` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | Колір та іконка |  |  | підпис поля | наш |  |
| `sources.groups.msg_genesis` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | Genesis |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `sources.groups.msg_robota` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | робота |  |  | повідомлення стану | наш |  |
| `sources.groups.msg_trello` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | Trello |  |  | повідомлення стану | наш |  |
| `sources.groups.label_2` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | 2 |  |  | підпис поля | дані: число з даних |  |
| `sources.groups.label_3` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | 3 |  |  | підпис поля | дані: число з даних |  |
| `sources.groups.msg_1_2_3` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | 1 2 3 |  |  | повідомлення стану | дані: число з даних |  |
| `sources.groups.msg_kolir_ikonka` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | колір · іконка |  |  | повідомлення стану | наш |  |
| `sources.groups.msg_monolead` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | Monolead |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `sources.groups.msg_telegram` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | Telegram |  |  | повідомлення стану | наш |  |
| `sources.groups.msg_katehorii_osobystoho_pobut` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, завантаження, успіх, базова | groups | Категорії «Особистого»: побут, навчання, спорт, ідеї, пошук роботи, лікар. |  |  | повідомлення стану | наш |  |
| `sources.header.title_hrupy_i_dzherela` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | header | Групи і джерела |  |  | заголовок | наш |  |
| `sources.telegram.title_monolead_telegram` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | telegram | Monolead · Telegram |  |  | заголовок | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `sources.telegram.label_telegram` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | telegram | Telegram |  |  | підпис поля | наш |  |
| `sources.telegram.msg_x` | Групи і джерела · порожній | telegram | — |  |  | повідомлення стану | наш |  |
| `sources.telegram.msg_telegram_bota_shche` | Групи і джерела · порожній | telegram | Telegram — — бота ще не додано в робочий чат |  |  | повідомлення стану | наш |  |
| `sources.telegram.msg_1_dodai_bota` | Групи і джерела · порожній | telegram | 1. Додай бота CRM у груповий чат Monolead. |  |  | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `sources.telegram.msg_2_u_botfather` | Групи і джерела · порожній | telegram | 2. У @BotFather вимкни privacy mode: /setprivacy, потім Disable. Так бот бачитиме всі повідомлення, а не лише команди. |  |  | повідомлення стану | змішаний — наш підпис + дані: дані користувача або файлу |  |
| `sources.telegram.msg_3_natysny_pereviryty` | Групи і джерела · порожній | telegram | 3. Натисни «Перевірити бота». |  |  | повідомлення стану | наш |  |
| `sources.telegram.btn_pereviryty_bota` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, успіх, базова | telegram | Перевірити бота |  |  | кнопка | наш |  |
| `sources.telegram.msg_09_40` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | 09:40 |  |  | повідомлення стану | дані: час із джерела |  |
| `sources.telegram.msg_telegram_09_40` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | Telegram 09:40 — бот у робочому чаті, privacy mode вимкнено, останнє повідомлення о 09:40 |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `sources.telegram.msg_bot_u_robochomu` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | Бот у робочому чаті: так |  |  | повідомлення стану | наш |  |
| `sources.telegram.msg_privacy_mode_vymkneno` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | Privacy mode: вимкнено — бот бачить усі повідомлення |  |  | повідомлення стану | наш |  |
| `sources.telegram.label_tvii_username_u` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | Твій @username у робочому чаті |  |  | підпис поля | наш |  |
| `sources.telegram.label_designer_me` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | @designer_me |  |  | підпис поля | дані: введене користувачем |  |
| `sources.telegram.label_povidomlennia_z_vidmitkoiu` | Групи і джерела · sources-bot-error, sources-bot-ok, помилка, успіх, базова | telegram | Повідомлення з відміткою цього імені і відповіді на твої повідомлення стають задачами одразу. Решта — у «Можливі задачі». |  |  | підпис поля | наш | назва: можливі-задачі |
| `sources.telegram.msg_x_2` | Групи і джерела · завантаження | telegram | … |  |  | повідомлення стану | дані: число з даних |  |
| `sources.telegram.msg_telegram_pereviriaiu_bota` | Групи і джерела · завантаження | telegram | Telegram … — перевіряю бота в робочому чаті |  |  | повідомлення стану | наш |  |
| `sources.trello.title_genesis_trello` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, базова | trello | Genesis · Trello |  |  | заголовок | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `sources.trello.label_trello` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, завантаження, успіх, базова | trello | Trello |  |  | підпис поля | наш |  |
| `sources.trello.msg_x` | Групи і джерела · порожній | trello | — |  |  | повідомлення стану | наш |  |
| `sources.trello.msg_trello_shche_ne` | Групи і джерела · порожній | trello | Trello — — ще не підключено |  |  | повідомлення стану | наш |  |
| `sources.trello.label_kliuch_dostupu_trello` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, базова | trello | Ключ доступу Trello |  |  | підпис поля | наш |  |
| `sources.trello.label_stvory_kliuch_i` | Групи і джерела · sources-bot-error, sources-bot-ok, порожній, помилка, базова | trello | Створи ключ і токен у налаштуваннях Trello для розробників і встав сюди. Ключ зберігається зашифрованим. |  |  | підпис поля | наш |  |
| `sources.trello.btn_pidkliuchyty_trello` | Групи і джерела · порожній | trello | Підключити Trello |  |  | кнопка | наш | дія: trello-знову |
| `sources.trello.msg_x_2` | Групи і джерела · sources-bot-error, помилка | trello | ! |  |  | повідомлення стану | наш |  |
| `sources.trello.msg_trello_ne_pidkliucheno` | Групи і джерела · sources-bot-error, помилка | trello | Trello ! — не підключено: Trello не прийняв ключ доступу |  |  | повідомлення стану | наш |  |
| `sources.trello.label_77c1` | Групи і джерела · sources-bot-error, помилка | trello | ••••••••••••77c1 |  |  | підпис поля | дані: введене користувачем |  |
| `sources.trello.msg_khybnyi_token_trello` | Групи і джерела · sources-bot-error, помилка | trello | Хибний токен. Trello відповів, що ключ недійсний або відкликаний. Створи новий токен у налаштуваннях Trello для розробників і встав його повністю, без пробілів. |  |  | повідомлення стану | наш |  |
| `sources.trello.btn_sprobuvaty_shche` | Групи і джерела · sources-bot-error, помилка | trello | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `sources.trello.btn_piznishe` | Групи і джерела · sources-bot-error, помилка | trello | Пізніше |  |  | кнопка | наш |  |
| `sources.trello.msg_x_3` | Групи і джерела · завантаження | trello | … |  |  | повідомлення стану | дані: число з даних |  |
| `sources.trello.msg_trello_pidkliuchaiu_trello` | Групи і джерела · завантаження | trello | Trello … — підключаю Trello: перевіряю ключ і отримую колонки дошки |  |  | повідомлення стану | наш |  |
| `sources.trello.title_trello_pidkliucheno_doshka` | Групи і джерела · успіх | trello | Trello підключено — дошка знову синхронізується |  |  | заголовок | наш |  |
| `sources.trello.msg_09_41` | Групи і джерела · успіх | trello | 09:41 |  |  | повідомлення стану | дані: час із джерела |  |
| `sources.trello.msg_trello_09_41` | Групи і джерела · успіх | trello | Trello 09:41 — підключено, дошка синхронізується, о 09:41 |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `sources.trello.msg_doshka_genesis_dyzain` | Групи і джерела · успіх | trello | Дошка: «Genesis — дизайн» |  |  | повідомлення стану | змішаний — наш підпис + дані: назви з Trello чи Figma, назва групи — задає користувач |  |
| `sources.trello.msg_kolonok_zistavleno_4` | Групи і джерела · успіх | trello | Колонок зіставлено: 4 — To Do — Tasks, Doing — In Progress, Review — In Review, Done — Approved |  |  | повідомлення стану | змішаний — наш підпис + дані: назви з Trello чи Figma | назва: апрув |
| `sources.trello.msg_kartok_otrymano_12` | Групи і джерела · успіх | trello | Карток отримано: 12 |  |  | повідомлення стану | наш |  |
| `sources.trello.btn_na_doshku` | Групи і джерела · успіх | trello | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `sources.trello.btn_zminyty_zistavlennia_kolonok` | Групи і джерела · успіх | trello | Змінити зіставлення колонок |  |  | кнопка | наш |  |
| `sources.trello.msg_09_12` | Групи і джерела · sources-bot-ok, базова | trello | 09:12 |  |  | повідомлення стану | дані: час із джерела |  |
| `sources.trello.msg_trello_09_12` | Групи і джерела · sources-bot-ok, базова | trello | Trello 09:12 — підключено, синхронізовано о 09:12 |  |  | повідомлення стану | змішаний — наш підпис + дані: час із джерела |  |
| `sources.trello.label_3f9a` | Групи і джерела · sources-bot-ok, базова | trello | ••••••••••••3f9a |  |  | підпис поля | дані: введене користувачем |  |
| `sources.trello.label_kolonky_doshky_genesis` | Групи і джерела · sources-bot-ok, базова | trello | Колонки дошки «Genesis — дизайн» і статуси CRM |  |  | підпис поля | змішаний — наш підпис + дані: назви з Trello чи Figma, назва групи — задає користувач | система |
| `sources.trello.label_kolonka_v_trello` | Групи і джерела · sources-bot-ok, базова | trello | Колонка в Trello |  |  | підпис поля | наш | система |
| `sources.trello.label_status_u_crm` | Групи і джерела · sources-bot-ok, базова | trello | Статус у CRM |  |  | підпис поля | наш | система |
| `sources.trello.msg_to_do_5` | Групи і джерела · sources-bot-ok, базова | trello | To Do · 5 карток |  |  | повідомлення стану | змішаний — наш підпис + дані: назви з Trello чи Figma |  |
| `sources.trello.label_tasks` | Групи і джерела · sources-bot-ok, базова | trello | Tasks |  |  | підпис поля | наш | система |
| `sources.trello.label_in_progress` | Групи і джерела · sources-bot-ok, базова | trello | In Progress |  |  | підпис поля | наш | система |
| `sources.trello.label_in_review` | Групи і джерела · sources-bot-ok, базова | trello | In Review |  |  | підпис поля | наш | система |
| `sources.trello.label_approved` | Групи і джерела · sources-bot-ok, базова | trello | Approved |  |  | підпис поля | наш | назва: апрув, система |
| `sources.trello.msg_doing_1_kartka` | Групи і джерела · sources-bot-ok, базова | trello | Doing · 1 картка |  |  | повідомлення стану | змішаний — наш підпис + дані: назви з Trello чи Figma |  |
| `sources.trello.msg_review_1_kartka` | Групи і джерела · sources-bot-ok, базова | trello | Review · 1 картка |  |  | повідомлення стану | наш |  |
| `sources.trello.msg_done_5_kartok` | Групи і джерела · sources-bot-ok, базова | trello | Done · 5 карток |  |  | повідомлення стану | змішаний — наш підпис + дані: назви з Trello чи Figma |  |
| `sources.trello.label_zvir_z_kolonkamy` | Групи і джерела · sources-bot-ok, базова | trello | Звір з колонками на своїй дошці Trello: кількість карток — як там зараз. |  |  | підпис поля | наш |  |
| `sources.trello.btn_zberehty` | Групи і джерела · sources-bot-ok, базова | trello | Зберегти |  |  | кнопка | наш |  |
| `sources-bot-error.state.title_bot_ne_bachyt` | Групи і джерела · sources-bot-error | state | Бот не бачить чат — як полагодити |  |  | заголовок | наш |  |
| `sources-bot-error.state.msg_1_dodai_bota` | Групи і джерела · sources-bot-error | state | 1. Додай бота CRM у груповий чат Monolead. |  |  | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `sources-bot-error.state.msg_2_u_botfather` | Групи і джерела · sources-bot-error | state | 2. У @BotFather: /setprivacy → Disable. |  |  | повідомлення стану | змішаний — наш підпис + дані: дані користувача або файлу |  |
| `sources-bot-error.state.msg_3_natysny_pereviryty` | Групи і джерела · sources-bot-error | state | 3. Натисни «Перевірити бота». |  |  | повідомлення стану | наш |  |
| `sources-bot-error.state.btn_pereviryty_bota` | Групи і джерела · sources-bot-error | state | Перевірити бота |  |  | кнопка | наш |  |
| `sources-bot-ok.state.title_bot_pratsiuie` | Групи і джерела · sources-bot-ok | state | Бот працює |  |  | заголовок | наш |  |
| `sources-bot-ok.state.msg_povidomlennia_iaki_pryishly` | Групи і джерела · sources-bot-ok | state | Повідомлення, які прийшли, поки бот не бачив чат, сам не підтягну. Перешли їх боту в особисті — стануть задачами. |  |  | повідомлення стану | наш |  |
| `sources-bot-ok.state.btn_na_doshku` | Групи і джерела · sources-bot-ok | state | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `wishes.catalog.title_kataloh_15_variantiv` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Каталог · 15 варіантів у 5 категоріях |  |  | заголовок | наш |  |
| `wishes.catalog.title_kvytok_u_kino` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Квиток у кіно |  |  | заголовок | наш |  |
| `wishes.catalog.label_rozvahy` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Розваги |  |  | підпис поля | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_300` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 300 XP · ~8 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.label_u_spysku` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | у списку |  |  | підпис поля | наш |  |
| `wishes.catalog.title_kvest_kimnata_z` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Квест-кімната з друзями |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_800` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 800 XP · ~20 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.btn_dodaty` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Додати |  |  | кнопка | наш |  |
| `wishes.catalog.title_kontsert_uliublenoho_hurtu` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Концерт улюбленого гурту |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_1200` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 1200 XP · ~30 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_knyzhka_pro_typohrafiku` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Книжка про типографіку |  |  | заголовок | наш |  |
| `wishes.catalog.label_tsikave` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Цікаве |  |  | підпис поля | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_400` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 400 XP · ~10 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_maister_klas_z` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Майстер-клас з кераміки |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_900` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 900 XP · ~22 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_onlain_kurs_z` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Онлайн-курс з моушн-дизайну |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_1500` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 1500 XP · ~38 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_kava_v_uliublenii` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Кава в улюбленій кавʼярні |  |  | заголовок | наш |  |
| `wishes.catalog.label_smakolyky` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Смаколики |  |  | підпис поля | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_100` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 100 XP · ~2 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_desert_bez_pryvodu` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Десерт без приводу |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_120` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 120 XP · ~3 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_pitsa_vvecheri` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Піца ввечері |  |  | заголовок | наш | назва: піца |
| `wishes.catalog.msg_crm_pidkazuie_250` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 250 XP · ~6 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_sketchbuk` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Скетчбук |  |  | заголовок | наш |  |
| `wishes.catalog.label_rechi` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Речі |  |  | підпис поля | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_200` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 200 XP · ~5 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_novi_navushnyky` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Нові навушники |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_1000` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 1000 XP · ~25 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_mekhanichna_klaviatura` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Механічна клавіатура |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_1400` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 1400 XP · ~35 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_vykhidnyi_bez_zadach` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Вихідний без задач |  |  | заголовок | наш |  |
| `wishes.catalog.label_vidpochynok` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Відпочинок |  |  | підпис поля | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_600` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 600 XP · ~15 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_masazh` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Масаж |  |  | заголовок | наш |  |
| `wishes.catalog.msg_crm_pidkazuie_700` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | CRM підказує ≈ 700 XP · ~18 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.catalog.title_poizdka_za_misto` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | catalog | Поїздка за місто |  |  | заголовок | наш |  |
| `wishes.categories.title_shcho_khochesh_otrymuvaty` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Що хочеш отримувати за виконані задачі? |  |  | заголовок | наш |  |
| `wishes.categories.msg_vybery_z_hotovykh` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Вибери з готових варіантів або допиши своє. XP — це гаманець: витратив на одну нагороду — на іншу треба заробити знову. |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `wishes.categories.btn_usi` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Усі |  |  | кнопка | наш |  |
| `wishes.categories.btn_rozvahy` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Розваги |  |  | кнопка | наш |  |
| `wishes.categories.btn_tsikave` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Цікаве |  |  | кнопка | наш |  |
| `wishes.categories.btn_smakolyky` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Смаколики |  |  | кнопка | наш |  |
| `wishes.categories.btn_rechi` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Речі |  |  | кнопка | наш |  |
| `wishes.categories.btn_vidpochynok` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | categories | Відпочинок |  |  | кнопка | наш |  |
| `wishes.header.title_moi_bazhannia` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, успіх, базова | header | Мої бажання |  |  | заголовок | наш | назва: нагороди-бажання |
| `wishes.mylist.title_moi_bazhannia_4` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Мої бажання · 4 |  |  | заголовок | наш | назва: нагороди-бажання |
| `wishes.mylist.msg_spysok_bazhan_ne` | Мої бажання · помилка | mylist | Список бажань не збережено. Немає зʼєднання з сервером. Твій вибір і ціни нижче на місці — спробуй ще раз. |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `wishes.mylist.label_kava_v_uliublenii` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Кава в улюбленій кавʼярні |  |  | підпис поля | наш |  |
| `wishes.mylist.label_100` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | 100 |  |  | підпис поля | дані: введене користувачем |  |
| `wishes.mylist.label_tsinu_stavysh_sam` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Ціну ставиш сам. CRM підказує ≈ 100 XP — це ~2 дн. за твоїм темпом ~40 XP на день [?] |  |  | підпис поля | змішаний — наш підпис + дані: число з даних | заглушка |
| `wishes.mylist.label_kvytok_u_kino` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Квиток у кіно |  |  | підпис поля | наш |  |
| `wishes.mylist.label_300` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | 300 |  |  | підпис поля | дані: введене користувачем |  |
| `wishes.mylist.label_tsinu_stavysh_sam_2` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Ціну ставиш сам. CRM підказує ≈ 300 XP — це ~8 дн. за твоїм темпом ~40 XP на день [?] |  |  | підпис поля | змішаний — наш підпис + дані: число з даних | заглушка |
| `wishes.mylist.label_novi_navushnyky` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Нові навушники |  |  | підпис поля | наш |  |
| `wishes.mylist.label_1000` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | 1000 |  |  | підпис поля | дані: введене користувачем |  |
| `wishes.mylist.label_tsinu_stavysh_sam_3` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Ціну ставиш сам. CRM підказує ≈ 1000 XP — це ~25 дн. за твоїм темпом ~40 XP на день [?] |  |  | підпис поля | змішаний — наш підпис + дані: число з даних | заглушка |
| `wishes.mylist.label_pokhid_u_hory` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Похід у гори з друзями — своє |  |  | підпис поля | наш |  |
| `wishes.mylist.label_1500` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | 1500 |  |  | підпис поля | дані: введене користувачем |  |
| `wishes.mylist.label_tsinu_stavysh_sam_4` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Ціну ставиш сам. CRM підказує ≈ 1500 XP — це ~38 дн. за твоїм темпом ~40 XP на день [?] |  |  | підпис поля | змішаний — наш підпис + дані: число з даних | заглушка |
| `wishes.mylist.label_dopysaty_svoie` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Дописати своє |  |  | підпис поля | наш |  |
| `wishes.mylist.label_nazva` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Назва |  |  | підпис поля | наш |  |
| `wishes.mylist.label_katehoriia` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Категорія |  |  | підпис поля | наш |  |
| `wishes.mylist.label_rozvahy` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Розваги |  |  | підпис поля | наш |  |
| `wishes.mylist.label_tsikave` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Цікаве |  |  | підпис поля | наш |  |
| `wishes.mylist.label_smakolyky` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Смаколики |  |  | підпис поля | наш |  |
| `wishes.mylist.label_rechi` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Речі |  |  | підпис поля | наш |  |
| `wishes.mylist.label_vidpochynok` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Відпочинок |  |  | підпис поля | наш |  |
| `wishes.mylist.label_tsina_v_xp` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Ціна в XP |  |  | підпис поля | наш |  |
| `wishes.mylist.label_crm_pidkazhe_tsinu` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | CRM підкаже ціну, щойно введеш назву: схожі варіанти коштують ≈ 1500 XP, це ~38 дн. |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `wishes.mylist.btn_dodaty_v_spysok` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Додати в список |  |  | кнопка | наш |  |
| `wishes.mylist.btn_sprobuvaty_shche` | Мої бажання · помилка | mylist | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `wishes.mylist.btn_nazad` | Мої бажання · помилка | mylist | Назад |  |  | кнопка | наш | дія: назад |
| `wishes.mylist.msg_propustyty_mozhna_bazhannia` | Мої бажання · wishes-added, помилка, wishes-filter, wishes-own, базова | mylist | Пропустити можна: бажання додаси пізніше з «Нагороди і цілі». |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `wishes.mylist.title_bazhannia_zberezheno_4` | Мої бажання · успіх | mylist | Бажання збережено · 4 нагороди |  |  | заголовок | наш | назва: нагороди-бажання |
| `wishes.mylist.msg_kava_v_uliublenii` | Мої бажання · успіх | mylist | Кава в улюбленій кавʼярні — 100 XP · вже вистачає з 240 у гаманці |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.mylist.msg_kvytok_u_kino` | Мої бажання · успіх | mylist | Квиток у кіно — 300 XP · лишилось 60, ~2 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.mylist.msg_novi_navushnyky_1000` | Мої бажання · успіх | mylist | Нові навушники — 1000 XP · лишилось 760, ~19 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.mylist.msg_pokhid_u_hory` | Мої бажання · успіх | mylist | Похід у гори з друзями — 1500 XP · своє · ~38 дн. |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes.mylist.msg_teper_vydno_na` | Мої бажання · успіх | mylist | Тепер видно, на що заробляєш XP. Список можна поповнити з «Нагороди і цілі». |  |  | повідомлення стану | наш | назва: нагороди-бажання |
| `wishes.mylist.btn_dali_do_doshky` | Мої бажання · успіх | mylist | Далі — до дошки |  |  | кнопка | наш | дія: на-дошку |
| `wishes.mylist.btn_do_nahorod` | Мої бажання · успіх | mylist | До нагород |  |  | кнопка | наш | назва: нагороди-бажання |
| `wishes.mylist.btn_zberehty_bazhannia_4` | Мої бажання · wishes-added, wishes-filter, wishes-own, базова | mylist | Зберегти бажання · 4 |  |  | кнопка | наш | назва: нагороди-бажання, дія: зберегти-список |
| `wishes.mylist.btn_propustyty` | Мої бажання · wishes-added, wishes-filter, wishes-own, базова | mylist | Пропустити |  |  | кнопка | наш |  |
| `wishes-added.state.title_pitsa_na_vechir` | Мої бажання · wishes-added | state | «Піца на вечір» у списку |  |  | заголовок | наш | назва: піца |
| `wishes-added.state.label_tsina_xp` | Мої бажання · wishes-added | state | Ціна, XP |  |  | підпис поля | наш |  |
| `wishes-added.state.label_120` | Мої бажання · wishes-added | state | 120 |  |  | підпис поля | дані: введене користувачем |  |
| `wishes-added.state.label_crm_pidkazuie_120` | Мої бажання · wishes-added | state | CRM підказує ≈ 120 XP — приблизно 3 дні за темпом ~40 XP на день. |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `wishes-added.state.btn_zberehty_spysok` | Мої бажання · wishes-added | state | Зберегти список |  |  | кнопка | наш | дія: зберегти-список |
| `wishes-added.state.btn_dopysaty_svoie` | Мої бажання · wishes-added | state | Дописати своє |  |  | кнопка | наш |  |
| `wishes-filter.state.title_kataloh_smakolyky` | Мої бажання · wishes-filter | state | Каталог: смаколики |  |  | заголовок | наш |  |
| `wishes-filter.state.btn_usi` | Мої бажання · wishes-filter | state | Усі |  |  | кнопка | наш |  |
| `wishes-filter.state.btn_rozvahy` | Мої бажання · wishes-filter | state | Розваги |  |  | кнопка | наш |  |
| `wishes-filter.state.btn_tsikave` | Мої бажання · wishes-filter | state | Цікаве |  |  | кнопка | наш |  |
| `wishes-filter.state.btn_smakolyky` | Мої бажання · wishes-filter | state | Смаколики |  |  | кнопка | наш |  |
| `wishes-filter.state.btn_rechi` | Мої бажання · wishes-filter | state | Речі |  |  | кнопка | наш |  |
| `wishes-filter.state.btn_vidpochynok` | Мої бажання · wishes-filter | state | Відпочинок |  |  | кнопка | наш |  |
| `wishes-filter.state.msg_pitsa_na_vechir` | Мої бажання · wishes-filter | state | Піца на вечір · ≈ 120 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних | назва: піца |
| `wishes-filter.state.msg_tort_z_uliublenoi` | Мої бажання · wishes-filter | state | Торт з улюбленої кондитерської · ≈ 160 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes-filter.state.msg_snidanok_u_kaviarni` | Мої бажання · wishes-filter | state | Сніданок у кавʼярні · ≈ 80 XP |  |  | повідомлення стану | змішаний — наш підпис + дані: число з даних |  |
| `wishes-filter.state.btn_dodaty_pitsa_na` | Мої бажання · wishes-filter | state | Додати «Піца на вечір» |  |  | кнопка | наш | назва: піца |
| `wishes-own.state.title_svoie_bazhannia` | Мої бажання · wishes-own | state | Своє бажання |  |  | заголовок | наш | назва: нагороди-бажання |
| `wishes-own.state.label_nazva` | Мої бажання · wishes-own | state | Назва |  |  | підпис поля | наш |  |
| `wishes-own.state.label_kvytok_na_kontsert` | Мої бажання · wishes-own | state | Квиток на концерт |  |  | підпис поля | дані: введене користувачем |  |
| `wishes-own.state.label_tsina_xp` | Мої бажання · wishes-own | state | Ціна, XP |  |  | підпис поля | наш |  |
| `wishes-own.state.label_pidkazka_400_xp` | Мої бажання · wishes-own | state | Підказка: ≈ 400 XP — приблизно 10 днів. |  |  | підпис поля | змішаний — наш підпис + дані: число з даних |  |
| `wishes-own.state.btn_dodaty` | Мої бажання · wishes-own | state | Додати |  |  | кнопка | наш |  |
| `theme.editor.title_nastrii_malo_syl` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Настрій «Мало сил» [?]: фон, картки, акценти |  |  | заголовок | наш | назва: настрої, заглушка |
| `theme.editor.msg_temu_ne_zberezheno` | Кольори і теми · помилка | editor | Тему не збережено. Не вдалося зберегти налаштування в браузері. Твій вибір нижче на місці — спробуй ще раз. |  |  | повідомлення стану | наш |  |
| `theme.editor.label_preset_malo_syl` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Пресет «Мало сил» [?] |  |  | підпис поля | наш | назва: настрої, заглушка |
| `theme.editor.label_fon` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Фон |  |  | підпис поля | наш |  |
| `theme.editor.label_teplyi_svitlyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | теплий світлий [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_svitlyi_zhovtuvatyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | світлий жовтуватий [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_svitlyi_blakytnyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | світлий блакитний [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_standartnyi_svitlyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | стандартний світлий |  |  | підпис поля | наш |  |
| `theme.editor.label_zalyvka_vsoho_ekrana` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Заливка всього екрана під дошкою. |  |  | підпис поля | наш |  |
| `theme.editor.label_kartky` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Картки |  |  | підпис поля | наш |  |
| `theme.editor.label_bili` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | білі |  |  | підпис поля | наш |  |
| `theme.editor.label_tonovani_pid_fon` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | тоновані під фон [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_koloru_hrupy` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | кольору групи [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_aktsenty` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Акценти |  |  | підпис поля | наш |  |
| `theme.editor.label_miakyi_zelenyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | мʼякий зелений [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_nasychenyi_pomaranchevyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | насичений помаранчевий [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_nasychenyi_synii` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | насичений синій [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_knopky_lichylnyky_poznachka` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Кнопки, лічильники, позначка поточного пункту. |  |  | підпис поля | наш |  |
| `theme.editor.label_kolir_kozhnoi_hrupy` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Колір кожної групи |  |  | підпис поля | наш |  |
| `theme.editor.label_hrupa` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Група |  |  | підпис поля | наш |  |
| `theme.editor.label_dzherelo` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Джерело |  |  | підпис поля | наш |  |
| `theme.editor.label_kolir` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Колір |  |  | підпис поля | наш |  |
| `theme.editor.label_zrazok` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Зразок |  |  | підпис поля | наш | заглушка |
| `theme.editor.msg_genesis` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Genesis |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `theme.editor.msg_trello` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Trello |  |  | повідомлення стану | наш |  |
| `theme.editor.label_nasychenyi_fioletovyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | насичений фіолетовий [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.label_miakyi_rozhevyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | мʼякий рожевий [?] |  |  | підпис поля | наш | заглушка |
| `theme.editor.msg_kolir_hrupy` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | колір групи |  |  | повідомлення стану | наш |  |
| `theme.editor.msg_monolead` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Monolead |  |  | повідомлення стану | дані: назва групи — задає користувач |  |
| `theme.editor.msg_telegram` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Telegram |  |  | повідомлення стану | наш |  |
| `theme.editor.msg_osobyste` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Особисте |  |  | повідомлення стану | наш |  |
| `theme.editor.msg_u_crm` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | у CRM |  |  | повідомлення стану | наш |  |
| `theme.editor.label_kolir_hrupy_odnakovyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | editor | Колір групи однаковий у всіх настроях: за ним видно, з якої групи задача. |  |  | підпис поля | наш |  |
| `theme.editor.btn_sprobuvaty_shche` | Кольори і теми · помилка | editor | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `theme.editor.btn_nazad` | Кольори і теми · помилка | editor | Назад |  |  | кнопка | наш | дія: назад |
| `theme.editor.title_temu_zberezheno_doshka` | Кольори і теми · успіх | editor | Тему збережено — дошка вже в новій темі |  |  | заголовок | наш |  |
| `theme.editor.msg_preset_malo_syl` | Кольори і теми · успіх | editor | Пресет «Мало сил» [?] збережено: фон — теплий світлий [?], картки — білі, акценти — мʼякий зелений [?]. |  |  | повідомлення стану | наш | назва: настрої, заглушка |
| `theme.editor.msg_preset_uvimknetsia_sam` | Кольори і теми · успіх | editor | Пресет увімкнеться сам, коли зранку вибереш настрій «Мало сил» [?]. |  |  | повідомлення стану | наш | назва: настрої, заглушка |
| `theme.editor.btn_na_doshku` | Кольори і теми · успіх | editor | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `theme.editor.btn_zminyty_shche` | Кольори і теми · успіх | editor | Змінити ще |  |  | кнопка | наш |  |
| `theme.editor.btn_zberehty_temu` | Кольори і теми · theme-group-color, theme-preset, базова | editor | Зберегти тему |  |  | кнопка | наш |  |
| `theme.editor.btn_nazad_bez_zmin` | Кольори і теми · theme-group-color, theme-preset, базова | editor | Назад без змін |  |  | кнопка | наш | дія: назад |
| `theme.header.title_kolory_i_temy` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | header | Кольори і теми |  |  | заголовок | наш |  |
| `theme.moods.title_preset_temy_na` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | Пресет теми на кожен настрій |  |  | заголовок | наш |  |
| `theme.moods.label_nastrii_dnia` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | Настрій дня [?] |  |  | підпис поля | наш | заглушка |
| `theme.moods.label_up` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | up |  |  | підпис поля | дані: введене користувачем | назва: настрої, система |
| `theme.moods.label_badoryi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | Бадьорий [?] |  |  | підпис поля | наш | назва: настрої, заглушка |
| `theme.moods.label_fon_svitlyi_zhovtuvatyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | фон — світлий жовтуватий, картки — білі, акценти — насичений помаранчевий [?] |  |  | підпис поля | наш | заглушка |
| `theme.moods.label_calm` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | calm |  |  | підпис поля | дані: введене користувачем | назва: настрої, система |
| `theme.moods.label_spokiinyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | Спокійний [?] |  |  | підпис поля | наш | назва: настрої, заглушка |
| `theme.moods.label_fon_svitlyi_blakytnyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | фон — світлий блакитний, картки — білі, акценти — насичений синій [?] |  |  | підпис поля | наш | заглушка |
| `theme.moods.label_low` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | low |  |  | підпис поля | дані: введене користувачем | назва: настрої, система |
| `theme.moods.label_malo_syl` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | Мало сил [?] |  |  | підпис поля | наш | назва: настрої, заглушка |
| `theme.moods.label_fon_teplyi_svitlyi` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | moods | фон — теплий світлий, картки — білі, акценти — мʼякий зелений [?] |  |  | підпис поля | наш | заглушка |
| `theme.moods.label_preset_vmykaietsia_sam` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | moods | Пресет вмикається сам, коли зранку вибираєш цей настрій. Стандартна тема є завжди. |  |  | підпис поля | наш |  |
| `theme.moods.label_fon_teplyi_svitlyi_2` | Кольори і теми · успіх | moods | фон — теплий світлий, картки — білі, акценти — мʼякий зелений [?] · збережено |  |  | підпис поля | наш | заглушка |
| `theme.preview.title_doshka_v_tsii` | Кольори і теми · помилка, theme-group-color, theme-preset, базова | preview | Дошка в цій темі |  |  | заголовок | наш |  |
| `theme.preview.msg_poperednii_perehliad_temu` | Кольори і теми · помилка | preview | попередній перегляд — тему ще не збережено, дошка поки в попередній темі |  |  | повідомлення стану | наш |  |
| `theme.preview.title_baner_dlia_email` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Банер для email-розсилки |  |  | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `theme.preview.label_genesis_nasychenyi_synii` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Genesis · насичений синій [?] |  |  | підпис поля | змішаний — наш підпис + дані: назва групи — задає користувач | заглушка |
| `theme.preview.label_2_hod` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | ~2 год |  |  | підпис поля | дані: число з даних |  |
| `theme.preview.title_maket_kartky_tovaru` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Макет картки товару |  |  | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `theme.preview.label_monolead_nasychenyi_fioletovyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Monolead · насичений фіолетовий [?] |  |  | підпис поля | змішаний — наш підпис + дані: назва групи — задає користувач | заглушка |
| `theme.preview.label_3_hod` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | ~3 год |  |  | підпис поля | дані: число з даних |  |
| `theme.preview.title_zapysatysia_do_stomatoloha` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Записатися до стоматолога |  |  | заголовок | дані: назва задачі чи пункт чекліста з Trello, Telegram або від користувача |  |
| `theme.preview.label_osobyste_miakyi_rozhevyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Особисте · мʼякий рожевий [?] |  |  | підпис поля | наш | заглушка |
| `theme.preview.label_15_khv` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | ~15 хв |  |  | підпис поля | дані: число з даних |  |
| `theme.preview.msg_fon_teplyi_svitlyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Фон: теплий світлий [?] |  |  | повідомлення стану | наш | заглушка |
| `theme.preview.msg_kartky_bili` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Картки: білі |  |  | повідомлення стану | наш |  |
| `theme.preview.msg_aktsenty_miakyi_zelenyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Акценти: мʼякий зелений [?] |  |  | повідомлення стану | наш | заглушка |
| `theme.preview.label_fon_teplyi_svitlyi` | Кольори і теми · помилка, theme-group-color, theme-preset, успіх, базова | preview | Фон: теплий світлий [?] Картки: білі Акценти: мʼякий зелений [?] |  |  | підпис поля | наш | заглушка |
| `theme.preview.btn_sprobuvaty_shche` | Кольори і теми · помилка | preview | Спробувати ще |  |  | кнопка | наш | дія: ще-раз |
| `theme.preview.title_doshka_v_novii` | Кольори і теми · успіх | preview | Дошка в новій темі |  |  | заголовок | наш |  |
| `theme.preview.msg_poperednii_perehliad_zberezhen` | Кольори і теми · успіх | preview | попередній перегляд — збережена тема, так зараз виглядає дошка |  |  | повідомлення стану | наш |  |
| `theme.preview.btn_na_doshku` | Кольори і теми · успіх | preview | На дошку |  |  | кнопка | наш | дія: на-дошку |
| `theme.preview.msg_poperednii_perehliad_tak` | Кольори і теми · theme-group-color, theme-preset, базова | preview | попередній перегляд — так виглядатиме дошка в настрій «Мало сил» [?] |  |  | повідомлення стану | наш | назва: настрої, заглушка |
| `theme.preview.btn_zberehty_temu` | Кольори і теми · theme-group-color, theme-preset, базова | preview | Зберегти тему |  |  | кнопка | наш |  |
| `theme-group-color.state.title_kolir_hrupy_genesis` | Кольори і теми · theme-group-color | state | Колір групи Genesis |  |  | заголовок | змішаний — наш підпис + дані: назва групи — задає користувач |  |
| `theme-group-color.state.btn_genesis` | Кольори і теми · theme-group-color | state | Genesis |  |  | кнопка | дані: назва групи — задає користувач |  |
| `theme-group-color.state.btn_monolead` | Кольори і теми · theme-group-color | state | Monolead |  |  | кнопка | дані: назва групи — задає користувач |  |
| `theme-group-color.state.btn_osobyste` | Кольори і теми · theme-group-color | state | Особисте |  |  | кнопка | наш |  |
| `theme-group-color.state.btn_kolir_1` | Кольори і теми · theme-group-color | state | колір 1 |  |  | кнопка | наш | заглушка |
| `theme-group-color.state.btn_kolir_2` | Кольори і теми · theme-group-color | state | колір 2 |  |  | кнопка | наш | заглушка |
| `theme-group-color.state.btn_kolir_3` | Кольори і теми · theme-group-color | state | колір 3 |  |  | кнопка | наш | заглушка |
| `theme-group-color.state.btn_kolir_4` | Кольори і теми · theme-group-color | state | колір 4 |  |  | кнопка | наш | заглушка |
| `theme-group-color.state.msg_poperednii_perehliad_kartky` | Кольори і теми · theme-group-color | state | попередній перегляд картки-папки Genesis |  |  | повідомлення стану | змішаний — наш підпис + дані: назва групи — задає користувач | заглушка |
| `theme-group-color.state.btn_zberehty` | Кольори і теми · theme-group-color | state | Зберегти |  |  | кнопка | наш |  |
| `theme-preset.state.title_preset_zariadzhenyi` | Кольори і теми · theme-preset | state | Пресет «Заряджений» |  |  | заголовок | наш | назва: настрої |
| `theme-preset.state.btn_zariadzhenyi` | Кольори і теми · theme-preset | state | Заряджений |  |  | кнопка | наш | назва: настрої |
| `theme-preset.state.btn_spokiinyi` | Кольори і теми · theme-preset | state | Спокійний |  |  | кнопка | наш | назва: настрої |
| `theme-preset.state.btn_miakyi` | Кольори і теми · theme-preset | state | Мʼякий |  |  | кнопка | наш | назва: настрої |
| `theme-preset.state.btn_svii` | Кольори і теми · theme-preset | state | Свій |  |  | кнопка | наш |  |
| `theme-preset.state.msg_poperednii_perehliad_fon` | Кольори і теми · theme-preset | state | попередній перегляд: фон · картки · акценти (колір — на етапі візуалу) |  |  | повідомлення стану | наш | заглушка |
| `theme-preset.state.btn_zastosuvaty` | Кольори і теми · theme-preset | state | Застосувати |  |  | кнопка | наш |  |
