# CRM-MMMY

Особистий CRM для дизайнера. Задачі з **Trello** і **Telegram** плюс особисті справи в одному яскравому, анімованому інтерфейсі з **ачівками, XP і реальними нагородами**.

**Репо:** https://github.com/natocheiev/crm-mmmy · **Сайт (GitHub Pages):** https://natocheiev.github.io/crm-mmmy/

## Що вміє (план)
- **MVP**: єдиний список і Kanban задач (Tasks → In Progress → In Review → Approved), дві роботи плюс «Особисте» з пріоритетами й розміром задач, двостороння синхронізація з Trello, збір задач з Telegram-чату через бота, особисті задачі й нагадування, голосове додавання задач, ачівки та XP, «Настрій дня», кастомізація кольорів.
- **Далі**: таймер часу, підсумок дня, календар задач, нотатки, статистика й графіки, нагадування в Telegram, мобільний адаптив.
- **Потім**: гроші й білінг, калькулятори, нові джерела задач, темна тема.

## Стек
Next.js · TypeScript · Tailwind · Motion · Supabase · Drizzle · grammY · Trello API

## Хостинг
Vercel Hobby + Supabase Free: **$0/міс**. Проєкт self-hostable: форкаєш, підключаєш свої Trello і Telegram, і в тебе власна CRM.

## Індекс артефактів
- [CLAUDE.md](./CLAUDE.md) — повний продуктовий бриф і правила роботи з репо
- [PRODUCT.md](./PRODUCT.md) — стислий контекст продукту для скіла impeccable: користувач, мета, позиціонування, обмеження, доступність WCAG 2.2 AA. Джерело правди — CLAUDE.md
- [DESIGN.md](./DESIGN.md) — смак дизайнера («Подобається» / «Не хочу») і 5 атрибутів вигляду продукту з рядками даних і прийомами; розбіжності даних і смаку вирішено автором 2026-12-02
- [concept/directions.html](./concept/directions.html) — шість візуальних напрямів, по три в ряд на 1440 px: Квиток, Сітка, Бенто, Помаранч, Ніч, Ліс; палітри з hex, шрифти, ключовий блок Дошки, статуси, порожній стан, іконки Solar ([на сайті](https://natocheiev.github.io/crm-mmmy/concept/directions.html))
- [design-system/tokens.css](./design-system/tokens.css) — токени активного напряму «Фігури»: кольори, статуси, шрифти, форма, межі, графік; екрани беруть значення тільки звідти.
- [design-system/icons.css](./design-system/icons.css) — іконки coolicons як змінні `--icon-*` (data-URI); файли — [design-system/icons/](./design-system/icons/). Логотип — [design-system/logo.svg](./design-system/logo.svg).
- [DESIGN.md, «Правила макета Figma»](./DESIGN.md#правила-макета-figma-2026-12-03--для-всіх-нових-екранів) — правила перероблених у Figma Дошки й навігації для всіх нових екранів (макет: [Figma](https://www.figma.com/design/cz1NYDdp6ufcTc19aircej/CRM-MMMY?node-id=0-1)).
- [wireframes/_visual.css](./wireframes/_visual.css) — напрям «Фігури» на екранах у кольорі: [Дошка](./wireframes/board.html) і [Підсумок дня](./wireframes/day.html) з усіма станами; правила — [wireframes/_conventions.md](./wireframes/_conventions.md), «Екрани в кольорі».
- [concept/figury.html](./concept/figury.html) — **активний** концепт «Фігури»; збережені: [Ліс](./concept/lis.html), [Квиток](./concept/kvytok.html), [Сітка](./concept/sitka.html), [Бенто](./concept/bento.html), [Помаранч](./concept/pomaranch.html), [Ніч](./concept/nich.html). Кожен — окремий файл зі своїм CSS
- [concept/references.md](./concept/references.md) — референси концепту: основа стилю (мудборд), прийоми monday.com, Habitica, Habitify, екрани Trello, Linear, GitHub; які тривоги персони знімає кожен
- [voice.md](./voice.md) — голос продукту, повний: контекст, принципи, словник, заборонене і правила мікрокопі за типами елементів. Весь текст пишемо за ним
- [microcopy.md](./microcopy.md) — джерело правди для тексту інтерфейсу: усі рядки вайрфреймів з ключами `екран.зона.елемент`, разом з атрибутами (`aria-label`, `title`, `placeholder`) і рядками з JS; колонки «було → стало» для кожного виправленого рядка ([виправлення дефектів 2026-11-30](./microcopy.md#таблиця))
- [JTBD.md](./JTBD.md) — Jobs-to-be-Done: головна робота, карта роботи, сили прогресу, job stories, бажані результати
- [personas.md](./personas.md) — реєстр персон: primary — автор
- [sitemap.md](./sitemap.md) — реєстр сутностей, екранів (з колонкою «Стани») і станів, навігація, матриця трасування; [«Стан → файл»](./sitemap.md#стан--файл) — усі 88 сторінок станів з назвами, як у навігаторі
- [flows.md](./flows.md) — user flows у Mermaid: main job, J2 (Telegram), J3 (голос), J11 (нагорода), J9 (похвала), J12 (бажання на старті), «Кольори і теми»
- [text.html](./text.html) — сторінка «Текст продукту»: voice.md і microcopy.md разом, інвентар з фільтрами і «було → стало» ([на сайті](https://natocheiev.github.io/crm-mmmy/text.html))
- [ia.html](./ia.html) — знімок IA: sitemap деревом, стани, матриця трасування; flows — у user-flows.html ([на сайті](https://natocheiev.github.io/crm-mmmy/ia.html))
- [user-flows.html](./user-flows.html) — flows у вигляді як у Figma: прямі кути, підсвітка одного шляху, міні-прев'ю вайрфреймів ([на сайті](https://natocheiev.github.io/crm-mmmy/user-flows.html))
- [tools/flows/](./tools/flows/) — генератор `user-flows.html` з flows.md, sitemap.md і wireframes/ (ELK-розкладка)
- [wireframes/_conventions.md](./wireframes/_conventions.md) — правила вайрфреймів: рамка, шапка й навігація, стани, назви файлів, переходи за flows.md
- [wireframes/_frame.css](./wireframes/_frame.css) — сірий каркас: рамка `.device`, зони, форми, заглушки
- [wireframes/board.html](./wireframes/board.html) — головний екран «Дошка», зразок для решти ([на сайті](https://natocheiev.github.io/crm-mmmy/wireframes/board.html))
- [wireframes/](./wireframes/) — вайрфрейми всіх 11 екранів sitemap.md і їхніх станів (99 сторінок: 47 основних і 52 окремі стани з flows.md): Дошка, Задача, Швидке додавання, Можливі задачі, Підсумок дня, Нагороди, Ачівки і Стіна пошани, Мої бажання, Похвали, Групи і джерела, Кольори і теми
- [index.html](./index.html) — стартова сторінка ([на сайті](https://natocheiev.github.io/crm-mmmy/))
- [_nav/tree.js](./_nav/tree.js) — дерево сторінок навігатора
- [research/](./research/) — дослідження
- [research/notes/people.md](./research/notes/people.md) — що research.md знає про людей і чого не знає
- [research/moodboard.md](./research/moodboard.md) — мудборд: 14 референсів автора, візуальна мова, яку він любить, і патерни структури для вайрфреймів
- [research/research.md](./research/research.md) — зведення дослідження: конкуренти, бенчмарк, патерни, гіпотези
- [research/research.html](./research/research.html) — те саме односторінковою HTML-сторінкою ([на сайті](https://natocheiev.github.io/crm-mmmy/research/research.html))
- [research/notes/03-competitors.md](./research/notes/03-competitors.md) — конкуренти: хард, софт, аспіраційні
- [research/notes/04-matrix.md](./research/notes/04-matrix.md) — матриця 5 конкурентів за осями брифу
- [research/notes/05-benchmark.md](./research/notes/05-benchmark.md) — бенчмарк виміру «Хто і звідки»: критерії, оцінка 5 продуктів, механізми для MVP
- [research/notes/06-patterns.md](./research/notes/06-patterns.md) — 5 UX-патернів для ключової задачі і вибір під наш контекст
- [research/screens/](./research/screens/) — скріни конкурентів (`04-*.png`) і бенчмарку (`05-*.png`)
