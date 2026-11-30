# Дослідження CRM-MMMY — зведення кроків 03–06

Зібрано з `research/notes/` 2026-11-01:
- [03-competitors](notes/03-competitors.md) — список конкурентів;
- [04-matrix](notes/04-matrix.md) — матриця;
- [05-benchmark](notes/05-benchmark.md) — бенчмарк;
- [06-patterns](notes/06-patterns.md) — UX-патерни.

Бриф продукту — [CLAUDE.md](../CLAUDE.md).

## Звідки дані

| Походження | Що взято |
|---|---|
| **Власний акаунт автора** | **Нічого.** Теки `research/screens/own/` немає, у кабінети конкурентів не заходили. |
| **Публічні сторінки** | Усе інше: лендинги, документація, App Store, відгуки, публічні скріни (`research/screens/04-*.png`, `05-*.png`, 1440×900). |
| **Бриф і JTBD** | Контекст продукту, болі й рішення — [CLAUDE.md](../CLAUDE.md), зі слів автора. |

**Позначки:**
- `[A1]` тощо — джерело зі списку в кінці файлу.
- `скрін:` — файл у `research/screens/`.
- «дані не підтверджені» — джерела немає.
- `~` — оцінка частково спирається на непрямі дані.

---

## 1. КОНКУРЕНТИ

П'ятеро з трьох груп (вибір — [04-matrix](notes/04-matrix.md), групи — [03-competitors](notes/03-competitors.md)):
- **хард:** Akiflow, Sunsama;
- **софт:** Trello;
- **аспіраційні:** Linear, Things 3.

### Матриця

| Вісь | Akiflow | Sunsama | Trello | Linear | Things 3 |
|---|---|---|---|---|---|
| **Перший екран** | «One app for tasks & calendars powered by AI»; макет: Inbox, тижневий календар, асистент Aki; 7-денний trial [A1, скрін: `04-akiflow-home.png`] | «Start Calm. Stay Focused. End Confident.»; колонки днів з картками і календар; 14 днів без картки [S6, скрін: `04-sunsama-home.png`] | «Capture, organize, and tackle your to-dos from anywhere»; телефон з Inbox та іконками Slack, Gmail, Teams [T1, скрін: `04-trello-home.png`] | «The product development system for teams and agents»; темна тема, одразу скрін продукту [скрін: `04-linear-home.png`] | Іконка, назва, один рядок опису, «Watch Introduction Video» [Th1, скрін: `04-things-home.png`] |
| **«Не губити жодної задачі»** | Universal Inbox з 19 featured-інтеграцій, зокрема Trello, Slack, Gmail; **Telegram немає** [A1, A2, скрін: `04-akiflow-integrations.png`] | Ранковий план: Dump → оцінка часу і Work/Personal → Defer з попередженням про перевантаження → розклад; Trello-картки перетягуються в день [S1, S5, S7, скрін: `04-sunsama-trello.png`] | Inbox: email, Slack/Teams, фото, віджет → картка в Inbox → на дошки [T1, T2] | Triage: вхідні з Slack, Sentry, Intercom, Front, Zendesk переглядаються до потрапляння в роботу [L1, скрін: `04-linear-triage-docs.png`] | Magic Plus, Share extension, Siri, Mail to Things → Inbox [Th2, Th3] |
| **«Хто і звідки»** | Звідки — іконка джерела в Inbox; хто — тільки в тексті задачі [скрін: `04-akiflow-home.png`] | Звідки — іконка джерела, тег каналу й оцінка часу на картці; хто — не видно [скріни: `04-sunsama-home.png`, `04-sunsama-trello.png`] | Звідки — іконки джерела на картках Inbox; хто — на першому екрані не видно [скрін: `04-trello-home.png`] | Обидва, але всередині задачі: «created the issue via Slack on behalf of Karri» [скрін: `04-linear-home.png`] | Ні — джерело й людину не показує [Th3, Th4] |
| **Як задача завершується** | Галочка; для Gmail зняти зірочку = done [A3]. Чи синхронізується завершення назад у Trello — **дані не підтверджені** | Daily shutdown: огляд дня, перенесення незакритого, «Done for the day»; галочка синхронізується в Trello [S1, S2, S5] | Вручну: колонка «Done» або архів [T2] | Accept / Decline / Duplicate / Snooze у Triage [L1] | Чекбокс → Logbook, зберігається безстроково [Th5] |
| **Мова інтерфейсу** | Сайт англійською [A1]; мова застосунку — **дані не підтверджені** | iOS: тільки English [S4] | **21 мова, зокрема українська** [T1, T2] | Мобільний застосунок: тільки English [L2] | 9 мов, української немає [Th2, скрін: `04-things-appstore.png`] |

### Три спільні патерни ринку

1. **Inbox-воронка.** Усі п'ятеро спершу складають вхідне в окреме місце, а вже потім розподіляють [A1, S1, T1, L1, Th2].
2. **Захоплення з будь-якого місця**: email, Slack, share-меню, віджет, голос [T1, T2, Th2, A3].
3. **Джерело показують іконкою на картці**: Akiflow, Sunsama, Trello [скріни: `04-akiflow-home.png`, `04-sunsama-trello.png`, `04-trello-home.png`].

### Три відмінності

1. **«Хто» майже ніхто не показує.** Джерело видно в Akiflow, Sunsama і Trello, людину — тільки в Linear, і то всередині задачі [скріни вище].
2. **Завершення відчувається по-різному.** Від сухого (Trello, Things) до ритуалу (Sunsama shutdown). Ніхто з п'яти не дає нагород і ачівок [T2, Th5, S1, S6]. Відсутність гейміфікації в цих продуктах — висновок з відкритих сторінок, а не повний аудит.
3. **Мова і джерела.** Українську має тільки Trello [T1]. Telegram як джерело не підтримує жоден з п'яти [A2, S5]. Для Trello, Linear і Things 3 це висновок з того, що Telegram не згаданий на їхніх сторінках.

---

## 2. БЕНЧМАРК

**Вимір: «Хто і звідки»** — найслабша вісь ринку щодо головного для аудиторії з брифу [CLAUDE.md §1].

Людина бачить на картці, з якого сервісу прийшла задача, але не бачить, хто її поставив і чому вона адресована їй [05-benchmark](notes/05-benchmark.md).

### Оцінка (8 критеріїв, шкала 1–5, сума з 40)

| Продукт | Ніша | Сума | Найсильніше | Джерела |
|---|---|---|---|---|
| Linear | розробка | 32 | профіль клієнта, шлях до оригіналу, фільтри | [L3, L4, скрін: `05-linear-customer-requests.png`, `05-linear-asks-slack.png`] |
| GitHub Notifications | сповіщення | 31 | групування за репозиторієм, мітка причини | [G1, G2, скрін: `05-github-notifications-docs.png`] |
| Missive | командна пошта | 30 | відправник першим рядком | [M1, M2, скрін: `05-missive-home.png`, `05-missive-channels.png`] |
| Zendesk | підтримка | 30 | хто, коли і через який канал — під заголовком | [Z1, Z2, скрін: `05-zendesk-lesson.png`] |
| Telegram (згадки) | месенджер | 26 | індикатор @, перехід по згадках | [TG1] |

Повна таблиця з балами за кожним критерієм — у [05-benchmark](notes/05-benchmark.md).

**Що не підтверджено:**
- **Missive, Zendesk, Linear:** чи видно канал або джерело прямо в списку — дані не підтверджені, ці оцінки позначені `~`.
- **GitHub:** фільтр `author:` описаний тільки в документації Enterprise [G3], для github.com дані не підтверджені.

### Топ-3 механізми для MVP

1. **Рядок походження на картці:** аватар людини, іконка джерела і назва чату чи дошки.
   - **Звідки взято:** Zendesk показує requester і «via email» під заголовком [Z1]; Linear — «via Slack on behalf of Karri» [скрін: `04-linear-home.png`].
   - **Чому:** обидва роблять це тільки всередині задачі. Винести на картку означає закрити прогалину ринку з розділу 1, відмінність 1.
2. **Мітка «чому це мені»:** «тебе відмітили», «відповідь на твоє», «без відмітки — можливо задача», «призначено в Trello».
   - **Звідки взято:** GitHub ставить мітку причини на кожен рядок [G1]; Telegram показує @ як «тебе відмітили» [TG1].
   - **Чому:** мітка відділяє автоматичні задачі від «Можливих задач» і закриває біль «задачі губились у Telegram» [CLAUDE.md §2].
3. **Сторінка людини:** клік по аватару відкриває всі задачі від цієї людини з обох робіт, плюс фільтр дошки за людиною.
   - **Звідки взято:** Linear Customer pages [L3]; панель запитувача в Zendesk [Z1].
   - **Чому:** задачі ставлять 2–4 людини, плюс незаплановані прохання [CLAUDE.md §2].

### Що не спрацює

**Автоматична задача з кожного повідомлення.** Так роблять Linear Advanced Asks «auto-create on every new message» [L4] і Zendesk «all requests … become tickets» [Z1].

У них канал існує тільки для запитів. Робочий Telegram-чат — жива розмова, тому автостворення засмітить дошку шумом. Це висновок з контексту брифу [CLAUDE.md §2–3]; на реальному чаті автора не перевіряли, тобто дані не підтверджені.

---

## 3. ПАТЕРНИ

**Обраний патерн ключової задачі: єдина статусна дошка (Kanban)** з вхідною зоною «Можливі задачі» перед колонкою `Tasks` [06-patterns](notes/06-patterns.md).

Чому саме він під наш контекст:
1. **Це ментальна модель автора.** «В моїх думках має бути CRM, де задачі на дошці і з ТГ, і з Трело»; перший пункт MVP — спільна Kanban-дошка [CLAUDE.md §2, §5].
2. **Статуси `In Review → Approved` відображають роботу дизайнера, яка залежить від інших.** Перехід в `Approved` — природна точка для XP і конфеті [CLAUDE.md §4, §6].
3. **Колонки CRM мапляться на колонки Trello**, тож двостороння синхронізація — той самий жест [CLAUDE.md §3]. Картка — полотно для рядка походження з розділу 2.

**Чому вхідна зона обов'язкова:** дошка змішує нерозібране з прийнятим. Усі п'ять конкурентів використовують inbox-воронку (розділ 1, патерн 1).

**Другий за умови — план дня «Сьогодні»** (як у Sunsama [S1, S7]). Він має сенс, коли з'являться оцінки часу і таймер [CLAUDE.md §5, друга черга].

**Не підходить — розмовний інтерфейс (чат-бот).** Задачі губились саме в стрічці Telegram [CLAUDE.md §2]. Бот лишається тільки як канал захоплення і нагадувань.

---

## 4. ВИСНОВКИ: прогалини → гіпотези

Гіпотези — це припущення для перевірки на прототипі й у використанні. Жодна поки не перевірена.

| # | Прогалина | Гіпотеза | Звідки випливає |
|---|---|---|---|
| 1 | На картці не видно, **хто** поставив задачу: на ринку тільки джерело | Якщо на картці є аватар людини поруч з іконкою джерела, автор визначає, від кого задача, без відкриття і швидше вирішує, з чого почати день | Розділ 1 (відмінність 1), розділ 2 (механізм 1) |
| 2 | **Telegram** як джерело задач не підтримує жоден з п'яти | Якщо бот збирає повідомлення з відміткою автоматично, а без відмітки — в «Можливі задачі» з лічильником, то з Telegram не загубиться жодна задача (болю «просіли по дедлайну» більше не буде) | Розділ 1 (відмінність 3), розділ 2 (механізм 2) |
| 3 | Ніхто не пояснює, **чому** задача адресована саме тобі (окрім GitHub і Telegram) | Якщо кожна задача має мітку причини, автор довіряє дошці й не перевіряє чат вручну | Розділ 2 (механізм 2) |
| 4 | Немає **місця, де зібрано все від однієї людини** серед агрегаторів задач | Якщо є сторінка людини, автор бачить навантаження від кожного замовника і незаплановані прохання (наприклад, від програміста) | Розділ 2 (механізм 3) |
| 5 | **Завершення не святкують**: ні нагород, ні ачівок | Якщо перехід в `Approved` дає XP і анімацію, а день закривається підсумком, у автора зникає відчуття «день пройшов, а я нічого не зробив» | Розділ 1 (відмінність 2), розділ 3 (причина 2) |
| 6 | **Українську мову** має тільки Trello | Якщо інтерфейс українською, продукт відчувається «своїм». Цінність для одного користувача низька, але вона важлива, якщо ділитися CRM з іншими | Розділ 1 (відмінність 3) |
| 7 | На дошці **вхідне змішується з прийнятим** | Якщо перед `Tasks` є зона «Можливі задачі», дошка лишається чистою, а нерозібране не губиться | Розділ 3 |

---

## 5. ПРОГАЛИНИ, ЗНАЙДЕНІ ПІД ЧАС IA

Додано 2026-11-10 під час роботи над [sitemap.md](../sitemap.md) і [flows.md](../flows.md). Це питання, від яких залежать розвилки у flows, але даних під них немає.

| # | Прогалина | Де впливає | Статус |
|---|---|---|---|
| 1 | **Бот не бачить історію чату.** Bot API отримує лише нові оновлення; методу, щоб прочитати повідомлення, написані, поки бот не працював, у документації немає [TG2]. Пропущене доведеться пересилати вручну | flows.md, J2 — гілка «бот знову бачить чат» | Висновок з відсутності методу в документації; на чаті автора не перевірено — **дані не підтверджені** |
| 2 | **Web Speech API і українська.** Чи розпізнає браузер українську в Chrome на Mac і на телефоні автора | flows.md, J3 — розвилки «браузер підтримує?» і «текст розпізнано?» | **дані не підтверджені**; уже в CLAUDE.md §9 |
| 3 | **Як часто приходить апрув і скільки задача висить в In Review** | flows.md, main — стан «чекає апрув N днів» | **дані не підтверджені**, N не визначено |
| 4 | **Пороги часу**: таймер понад 8 год вважається забутим; акцент на можливих задачах через 4 год; автозбереження голосової задачі через 3 с | flows.md — main, J2, J3 | Припущення [?], не перевірено на робочому дні автора |
| 5 | **Скільки можливих задач з Telegram — справжні задачі**, а скільки шуму | sitemap.md, `inbox.html`; гіпотеза 2 у розділі 4 | **дані не підтверджені**, реальний чат не аналізували |
| 6 | **Хто ставить ціль для нагороди** — автор чи CRM | sitemap.md, сутність «Ціль» [?]; flows.md, J11 | Відкрите питання до автора |

---

## 6. ДОДАТКОВИЙ КОНКУРЕНТ: NotchOwl

Додано 2026-11-10. Планер для macOS у «чубчику» екрана: задачі, нотатки, таймер, календар [N1]. **Непрямий конкурент (софт):** та сама робота «зібрати день в одному місці», але без Trello і Telegram, без груп-робіт і без гейміфікації. Тільки macOS, ліцензія $12 — беремо лише патерни [03-competitors](notes/03-competitors.md#notchowl), [06-patterns](notes/06-patterns.md#доповнення-notchowl-2026-11-10).

| Наша задача | Що в NotchOwl | Що беремо |
|---|---|---|
| J7 підсумок дня | **Wrap up**: що зроблено, а решту — «на завтра» або в Inbox | Кінець дня в `day.html`: спершу «ось що зроблено», потім куди діти решту |
| J1, J8 початок дня | **Plan your day**: задачі без часу — у вільні проміжки | План під настрій підбирає задачі за розміром, без розкладу по годинах |
| J3 голос | Розпізнавання на пристрої, «завтра о 17» → дата й час | Підтверджує підхід: безкоштовне розпізнавання + витяг дедлайну |
| J5 таймер, біль 4 | Таймер видно й у згорнутому стані; пауза, коли Mac спить; «+5 хв»; повертає з застосунків-відволікань | Час у назві вкладки / міні-плашка; пауза при неактивності замість «забутого таймера» |
| J6, J9 матеріали й похвала | **Clips**: скрін чи скопійоване → у задачу | Вставити скрін з буфера в задачу або в похвалу |
| Можливі задачі | **Week + Inbox**: недатовані задачі окремо, перетягуються на дні | Перетягнути можливу задачу на дошку — ще один спосіб прийняти її |
| Нотатки [?] | Рядок нотатки → задача (⌘+Enter) | Нотатка як ще один вхід для задач |
| Статистика | Insights: задачі, фокус-час, стрік, найпродуктивніші години | Найпродуктивніші години поряд із настроєм (§6 брифу) |
| Нагадування | «Відкласти / готово» прямо в сповіщенні | Inline-кнопки в нагадуваннях Telegram-бота |

**Чого в NotchOwl немає:** Telegram і чатів (J2), груп-робіт з кольорами, XP, нагород, ачівок, «Настрою дня», похвал (J8, J9, J11), веба і телефона без Apple. Це підтверджує нашу нішу з розділу 4.

## 7. МОВА КОНКУРЕНТІВ

Додано 2026-11-30 для [voice.md](../voice.md). У кабінети не заходили. Текст узято зі скрінів лендингів у `research/screens/` і з 12 публічних сторінок: довідки, інструкції до ключової задачі (вхідне → розбір → завершення) і відгуки в App Store [V1–V12]. **Не завантажились:** сторінка фіч Sunsama (з'єднання відхилено), сторінка Akiflow в App Store (404), відгуки Trello в Google Play (сторінка без відгуків). Відгуків з Google Play немає зовсім.

### Як говорять продукти

| Продукт | Лендинг (скріни) | Інтерфейс і довідка | Тон |
|---|---|---|---|
| **Akiflow** | «powered by AI», «Built for founders, operators, and obsessed doers», «Save hours every week» [скрін: `04-akiflow-home.png`] | «Connect all your tools with Akiflow», «Can't see your integration?», «7 days free. Cancel anytime.» [V3] | маркетинговий хайп, «engineered with cutting-edge performance» |
| **Sunsama** | «Start each day right. End each day fulfilled.», «Never lose another day to distraction.» [скрін: `04-sunsama-planning-shutdown.png`] | «There is now a 'daily shutdown' ritual», «pack up and go home (or just stop working)» [V1] | спокійний, розмовний, на «you» |
| **Trello** | «Escape the clutter and chaos—unleash your productivity», «Sign up - it's free!» [скрін: `04-trello-home.png`] | «Add card», «Archive card», «Deleting a card is permanent, and deleted cards can't be restored.» [V8, V9] | лендинг — хайп, довідка — суха інструкція |
| **Trello українською** | «Невдовзі ваша продуктивність злетить до небес.», «Зареєструйтеся — це безкоштовно!», «Папка «Вхідні»» [V11] | — | на «ви», корпоративний хайп; переклад якісний, не машинний |
| **Linear** | — | «Triage», «accept», «decline», «mark as duplicate», «snooze» [V6] | технічний, мова системи |
| **Things 3** | «Organize your life», «The award-winning to-do app» [скрін: `04-things-appstore.png`] | «Inbox», «Logbook», «Someday», «x to-dos were moved out of the Inbox», «Ideally, start the day by quickly reviewing the list» [V4, V5] | спокійний і навчальний, на лендингу — «Beautiful.», «Magic.» |

### Як говорять люди у відгуках

App Store, своїми словами. Оцінки окремих відгуків у завантаженому тексті не видно.

| Про що | Цитати |
|---|---|
| **Полегшення, емоції** | «I feel so regulated when I use the app.», «My stress levels? Halved.», «Holy cow, is this my literal lifeline.» (Sunsama [V2]); «This app is my life saver…» (Things [V7]) |
| **Втрата даних і збої** | «I've lost so much data because of this» (Linear [V10]); «The app frequently freezes.» і застосунок видаляє заплановане (Sunsama [V2]) |
| **Ведення задач — робота сама по собі** | «It became a procrastination tool.», «I could spend an hour entering dates, setting up filters», «time consuming to enter tasks» (Things [V7]) |
| **Телефон слабший за десктоп** | «the app lags behind the desktop, literally and figuratively.» (Trello [V12]); «Underdeveloped mobile app for a pricey membership» (Sunsama [V2]); «the app just kind of falls flat» (Linear [V10]) |
| **Відповіді розробників** | «We're sorry to hear you're running into issues with Trello.» (Trello [V12]); «Sorry for the trouble here…» (Linear [V10]); «Cheers!» (Things, Sunsama) |

### Висновки для голосу

1. **Конкуренти говорять двома голосами, і обидва не наші.** Лендинги обіцяють і хайпують («unleash your productivity», «злетить до небес», «powered by AI»). Інтерфейс і довідка говорять мовою системи: «Archive card», «Triage», «decline», «Logbook». Спокійно й по-людськи говорить тільки Sunsama.
2. **Ніхто не говорить українською на «ти».** Українська є тільки в Trello, і там «ви» та корпоративний хайп.
3. **Люди у відгуках говорять про почуття** («regulated», «stress halved», «lifeline») **і про страх втратити** («lost so much data», застосунок «delete it»). Продукти про це не говорять: їхні тексти — або обіцянка, або команда.
4. **Ведення задач легко стає окремою роботою** («procrastination tool», «an hour entering dates»). Тексту, який вимагає уваги, має бути менше.

## Джерела

Усі — публічні сторінки. Перелік за кроками — у [04-matrix](notes/04-matrix.md) і [05-benchmark](notes/05-benchmark.md); тут ідентифікатори перенумеровано, щоб не повторювались.

**Akiflow**
- [A1] https://akiflow.com/
- [A2] https://akiflow.com/integrations
- [A3] https://www.usecarly.com/blog/akiflow-review/ — огляд, опублікований конкурентом Carly

**Sunsama**
- [S1] https://thesweetsetup.com/how-to-startup-and-shutdown-your-day-with-sunsama/
- [S2] https://roadmap.sunsama.com/changelog/daily-shutdown
- [S4] https://apps.apple.com/us/app/sunsama/id1475755747
- [S5] https://www.sunsama.com/integrations/trello
- [S6] https://www.sunsama.com/
- [S7] https://www.sunsama.com/features/daily-planning-and-shutdown

**Trello**
- [T1] https://trello.com/home
- [T2] https://apps.apple.com/us/app/trello-organize-anything/id461504587

**Linear**
- [L1] https://linear.app/docs/triage
- [L2] https://apps.apple.com/us/app/linear-mobile/id1645587184
- [L3] https://linear.app/docs/customer-requests
- [L4] https://linear.app/docs/linear-asks-slack

**Things 3**
- [Th1] https://culturedcode.com/things/
- [Th2] https://apps.apple.com/us/app/things-3/id904237743
- [Th3] https://culturedcode.com/things/blog/2017/12/mail-to-things/
- [Th4] https://culturedcode.com/things/features/
- [Th5] https://culturedcode.com/things/support/articles/4001304/

**Missive**
- [M1] https://missiveapp.com/
- [M2] https://missiveapp.com/features

**Zendesk**
- [Z1] https://support.zendesk.com/hc/en-us/articles/4408881925786
- [Z2] https://developer.zendesk.com/api-reference/ticketing/tickets/ticket-requests/

**GitHub**
- [G1] https://docs.github.com/en/subscriptions-and-notifications/concepts/about-notifications
- [G2] https://docs.github.com/en/enterprise-server@3.19/subscriptions-and-notifications/reference/inbox-filters
- [G3] https://docs.github.com/fr/github-ae@latest/account-and-profile/managing-subscriptions-and-notifications-on-github/viewing-and-triaging-notifications/managing-notifications-from-your-inbox

**Telegram**
- [TG1] https://core.telegram.org/api/mentions
- [TG2] https://core.telegram.org/bots/api — Bot API: бот отримує оновлення (getUpdates / webhook), окремого методу для історії чату немає

**NotchOwl**
- [N1] https://www.notchowl.com/ — лендинг: фічі, ціна, FAQ

**Мова конкурентів** (розділ 7, завантажено 2026-11-30)
- [V1] https://roadmap.sunsama.com/changelog/daily-shutdown
- [V2] https://apps.apple.com/us/app/sunsama/id1475755747?see-all=reviews — відгуки
- [V3] https://akiflow.com/integrations
- [V4] https://culturedcode.com/things/support/articles/4001304/
- [V5] https://culturedcode.com/things/features/
- [V6] https://linear.app/docs/triage
- [V7] https://apps.apple.com/us/app/things-3/id904237743?see-all=reviews — відгуки
- [V8] https://support.atlassian.com/trello/docs/trello-inbox/
- [V9] https://support.atlassian.com/trello/docs/archiving-and-deleting-cards/
- [V10] https://apps.apple.com/us/app/linear-mobile/id1645587184?see-all=reviews — відгуки
- [V11] https://trello.com/uk
- [V12] https://apps.apple.com/us/app/trello-organize-anything/id461504587?see-all=reviews — відгуки

**Скріни** (`research/screens/`, усі з публічних сторінок):
- **04:** `04-akiflow-home`, `04-akiflow-integrations`, `04-sunsama-home`, `04-sunsama-planning-shutdown`, `04-sunsama-trello`, `04-trello-home`, `04-trello-templates`, `04-linear-home`, `04-linear-triage-docs`, `04-things-home`, `04-things-appstore`.
- **05:** `05-missive-home`, `05-missive-channels`, `05-linear-customer-requests`, `05-linear-asks-slack`, `05-github-notifications-docs`, `05-zendesk-lesson`.
