// Дерево сторінок репо — єдине джерело для навігатора.
// Шляхи — від кореня репо. Елемент верхнього рівня — або сторінка
// { title, href, children? }, або гілка { branch, items: [сторінки] }.
// Розділ у гілці — { title, children: [сторінки] } без href (напр. група екранів зі sitemap.md).
// children у сторінки з href — стани того самого екрана; навігатор показує їх підфільтром під екраном, а не окремими пунктами.
// Додавай лише сторінки, які вже існують; гілка з'являється разом зі своєю першою сторінкою.
window.NAV_TREE = [
  { title: "Головна", href: "index.html" },
  {
    branch: "Ресерч",
    items: [
      { title: "Дослідження", href: "research/research.html" },
    ],
  },
  {
    branch: "Структура",
    items: [
      { title: "Інформаційна архітектура", href: "ia.html" },
      { title: "User flows", href: "user-flows.html" },
    ],
  },
  {
    branch: "Текст",
    items: [
      { title: "Текст продукту", href: "text.html" },
    ],
  },
  {
    branch: "Концепт",
    items: [
      { title: "Напрями візуалу", href: "concept/directions.html" },
      {
        title: "Концепти",
        children: [
          { title: "Фігури — активний", href: "concept/figury.html" },
          { title: "Ліс", href: "concept/lis.html" },
          { title: "Квиток", href: "concept/kvytok.html" },
          { title: "Сітка", href: "concept/sitka.html" },
          { title: "Бенто", href: "concept/bento.html" },
          { title: "Помаранч", href: "concept/pomaranch.html" },
          { title: "Ніч", href: "concept/nich.html" },
        ],
      },
    ],
  },
  {
    branch: "Екрани",
    items: [
      {
        title: "Перший запуск",
        children: [
          {
            title: "Онбординг",
            href: "wireframes/onboarding.html",
            children: [
              { title: "Крок 2", href: "wireframes/onboarding-xp.html" },
              { title: "Крок 3", href: "wireframes/onboarding-sources.html" },
            ],
          },
          {
            title: "Реєстрація",
            href: "wireframes/signup.html",
            children: [
              { title: "Помилка", href: "wireframes/signup-error.html" },
              { title: "Завантаження", href: "wireframes/signup-loading.html" },
              { title: "Успіх — перевір пошту", href: "wireframes/signup-success.html" },
              { title: "Google не підтвердив", href: "wireframes/signup-google-error.html" },
              { title: "Посилання прострочене", href: "wireframes/signup-link-error.html" },
              { title: "Акаунт створено", href: "wireframes/signup-done.html" },
            ],
          },
          {
            title: "Вхід",
            href: "wireframes/login.html",
            children: [
              { title: "Помилка", href: "wireframes/login-error.html" },
              { title: "Завантаження", href: "wireframes/login-loading.html" },
              { title: "Успіх — лист для нового пароля", href: "wireframes/login-success.html" },
              { title: "Google не підтвердив", href: "wireframes/login-google-error.html" },
            ],
          },
          {
            title: "Підключення джерел",
            href: "wireframes/connect.html",
            children: [
              { title: "Помилка", href: "wireframes/connect-error.html" },
              { title: "Завантаження", href: "wireframes/connect-loading.html" },
              { title: "Успіх", href: "wireframes/connect-success.html" },
              { title: "Вибрати дошку Trello", href: "wireframes/connect-trello.html" },
              { title: "Бот у Telegram", href: "wireframes/connect-telegram.html" },
              { title: "Бот не бачить чат", href: "wireframes/connect-telegram-error.html" },
              { title: "Групи", href: "wireframes/connect-groups.html" },
            ],
          },
        ],
      },
      {
        title: "Настрій дня — відкладено",
        children: [
          {
            title: "Настрій дня — відкладено",
            href: "wireframes/board-mood.html",
            children: [
              { title: "Настрій пропущено", href: "wireframes/board-mood-skip.html" },
              { title: "Настрій не збережено", href: "wireframes/board-mood-error.html" },
            ],
          },
        ],
      },
      {
        title: "Задачі",
        children: [
          {
            title: "Дошка",
            href: "wireframes/board.html",
            children: [
              { title: "Порожній", href: "wireframes/board-empty.html" },
              { title: "Помилка", href: "wireframes/board-error.html" },
              { title: "Завантаження", href: "wireframes/board-loading.html" },
              { title: "Успіх", href: "wireframes/board-success.html" },
              { title: "Джерело відключено", href: "wireframes/board-source-off.html" },
              { title: "Лічильник +1", href: "wireframes/board-counter.html" },
              { title: "Картку перетягнуто", href: "wireframes/board-drag.html" },
              { title: "Очікує синхронізації", href: "wireframes/board-sync-pending.html" },
              { title: "На ревʼю", href: "wireframes/board-review.html" },
              { title: "Чекає апрув", href: "wireframes/board-waiting.html" },
              { title: "Апрув — XP і конфеті", href: "wireframes/board-approved.html" },
              { title: "Таймер іде у віджеті", href: "wireframes/board-timer.html" },
              { title: "Бот не бачить чат", href: "wireframes/board-bot-warn.html" },
              { title: "Нова задача з Telegram", href: "wireframes/board-new-task.html" },
              { title: "Чекає понад 4 год", href: "wireframes/board-nudge.html" },
              { title: "Очікує відправки", href: "wireframes/board-pending.html" },
              { title: "XP донарахую пізніше", href: "wireframes/board-xp-pending.html" },
              { title: "Нова ачівка", href: "wireframes/board-achievement.html" },
              { title: "Баланс XP оновлено", href: "wireframes/board-xp.html" },
            ],
          },
          {
            title: "Задача",
            href: "wireframes/task.html",
            children: [
              { title: "Помилка", href: "wireframes/task-error.html" },
              { title: "Завантаження", href: "wireframes/task-loading.html" },
              { title: "Таймер іде", href: "wireframes/task-timer.html" },
              { title: "Таймер на паузі", href: "wireframes/task-paused.html" },
            ],
          },
          {
            title: "Швидке додавання",
            href: "wireframes/capture.html",
            children: [
              { title: "Помилка", href: "wireframes/capture-error.html" },
              { title: "Завантаження", href: "wireframes/capture-loading.html" },
              { title: "Успіх", href: "wireframes/capture-success.html" },
              { title: "Поле для диктовки", href: "wireframes/capture-fallback.html" },
              { title: "Не почув", href: "wireframes/capture-heard-error.html" },
              { title: "Перевірка розпізнаного", href: "wireframes/capture-parsed.html" },
              { title: "Правка", href: "wireframes/capture-edit.html" },
              { title: "Зберігаю", href: "wireframes/capture-saving.html" },
              { title: "Збережено на пристрої", href: "wireframes/capture-offline.html" },
            ],
          },
        ],
      },
      {
        title: "Можливі задачі",
        children: [
          {
            title: "Можливі задачі",
            href: "wireframes/inbox.html",
            children: [
              { title: "Розбір незакритого", href: "wireframes/day-wrap.html" },
              { title: "План на завтра не збережено", href: "wireframes/day-wrap-error.html" },
              { title: "Порожній", href: "wireframes/inbox-empty.html" },
              { title: "Помилка", href: "wireframes/inbox-error.html" },
              { title: "Завантаження", href: "wireframes/inbox-loading.html" },
              { title: "Успіх", href: "wireframes/inbox-success.html" },
              { title: "Вже є на дошці", href: "wireframes/inbox-duplicate.html" },
              { title: "Відхилено", href: "wireframes/inbox-rejected.html" },
              { title: "Введи назву", href: "wireframes/inbox-title.html" },
              { title: "Перетворити на місці", href: "wireframes/inbox-convert.html" },
              { title: "Немає зʼєднання", href: "wireframes/inbox-convert-error.html" },
            ],
          },
        ],
      },
      {
        title: "Підсумок дня",
        children: [
          {
            title: "Підсумок дня",
            href: "wireframes/day.html",
            children: [
              { title: "Порожній", href: "wireframes/day-empty.html" },
              { title: "Помилка", href: "wireframes/day-error.html" },
              { title: "Завантаження", href: "wireframes/day-loading.html" },
              { title: "Успіх", href: "wireframes/day-success.html" },
            ],
          },
        ],
      },
      {
        title: "Мотивація",
        children: [
          {
            title: "Нагороди",
            href: "wireframes/rewards.html",
            children: [
              { title: "Порожній", href: "wireframes/rewards-empty.html" },
              { title: "Помилка", href: "wireframes/rewards-error.html" },
              { title: "Завантаження", href: "wireframes/rewards-loading.html" },
              { title: "Успіх", href: "wireframes/rewards-success.html" },
              { title: "Прогрес", href: "wireframes/rewards-progress.html" },
              { title: "Змінити ціну", href: "wireframes/rewards-edit.html" },
              { title: "XP не списано", href: "wireframes/rewards-claim-error.html" },
              { title: "Додати з каталогу", href: "wireframes/rewards-catalog.html" },
            ],
          },
          {
            title: "Ачівки і Стіна пошани",
            href: "wireframes/trophies.html",
            children: [
              { title: "Порожній", href: "wireframes/trophies-empty.html" },
              { title: "Помилка", href: "wireframes/trophies-error.html" },
              { title: "Завантаження", href: "wireframes/trophies-loading.html" },
            ],
          },
          {
            title: "Мої бажання",
            href: "wireframes/wishes.html",
            children: [
              { title: "Помилка", href: "wireframes/wishes-error.html" },
              { title: "Успіх", href: "wireframes/wishes-success.html" },
              { title: "Каталог за категоріями", href: "wireframes/wishes-filter.html" },
              { title: "Варіант у списку", href: "wireframes/wishes-added.html" },
              { title: "Своє бажання", href: "wireframes/wishes-own.html" },
            ],
          },
          {
            title: "Похвали",
            href: "wireframes/praise.html",
            children: [
              { title: "Порожній", href: "wireframes/praise-empty.html" },
              { title: "Помилка", href: "wireframes/praise-error.html" },
              { title: "Завантаження", href: "wireframes/praise-loading.html" },
              { title: "Успіх", href: "wireframes/praise-success.html" },
              { title: "Стрічка для перечитування", href: "wireframes/praise-reading.html" },
              { title: "Файл не завантажився", href: "wireframes/praise-file-error.html" },
              { title: "Зберігаю", href: "wireframes/praise-saving.html" },
              { title: "Немає зʼєднання", href: "wireframes/praise-save-error.html" },
            ],
          },
        ],
      },
      {
        title: "Групи і джерела",
        children: [
          {
            title: "Групи і джерела",
            href: "wireframes/sources.html",
            children: [
              { title: "Порожній", href: "wireframes/sources-empty.html" },
              { title: "Помилка", href: "wireframes/sources-error.html" },
              { title: "Завантаження", href: "wireframes/sources-loading.html" },
              { title: "Успіх", href: "wireframes/sources-success.html" },
              { title: "Бот: інструкція", href: "wireframes/sources-bot-error.html" },
              { title: "Бот працює", href: "wireframes/sources-bot-ok.html" },
            ],
          },
        ],
      },
      {
        title: "Вигляд",
        children: [
          {
            title: "Кольори і теми",
            href: "wireframes/theme.html",
            children: [
              { title: "Помилка", href: "wireframes/theme-error.html" },
              { title: "Успіх", href: "wireframes/theme-success.html" },
              { title: "Пресет настрою", href: "wireframes/theme-preset.html" },
              { title: "Колір групи", href: "wireframes/theme-group-color.html" },
            ],
          },
        ],
      },
    ],
  },
];
