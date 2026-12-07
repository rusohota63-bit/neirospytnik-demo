/* Нейроспутник - статическое демо.
   Вход, доступ и прогресс живут в localStorage. Сервера нет. */

const TRACKS = [
  {
    id: "deepseek",
    title: "Сайт и бот на DeepSeek",
    subtitle: "Первый трек: страница и Telegram-бот",
    description:
      "Учимся ставить DeepSeek Harness, собирать сайт и первого бота. Два проекта, которые можно показать, и понятный следующий шаг.",
    price: 4900,
    modules: [
      {
        title: "Старт",
        lessons: [
          {
            id: "zachem-spytnik",
            title: "Зачем спутник",
            summary: "Три проекта и один маршрут",
            duration: 0,
            body: `
              <h2>Зачем этот курс</h2>
              <p>Мы собираем три вещи: сайт, бота и инструмент для работы. Не учим сорок инструментов, а делаем проекты, которые можно показать.</p>
              <h2>Почему DeepSeek и Qwen</h2>
              <p>DeepSeek Harness и Qwen Coder - основа. Они доступнее, и на них можно пройти весь маршрут. Codex и Antigravity - второй взгляд, если есть доступ.</p>
              <h2>Как устроен спутник</h2>
              <ul>
                <li><strong>Короткие уроки.</strong> Один урок - одна задача.</li>
                <li><strong>Практика сразу.</strong> Посмотрел - сделал.</li>
                <li><strong>Прогресс виден.</strong> Отмечай уроки и возвращайся к пропущенному.</li>
              </ul>
              <blockquote><p>Лучше маленький опубликованный проект, чем большой черновик.</p></blockquote>
            `,
          },
          {
            id: "ustanovka-harness",
            title: "Установка DeepSeek Harness",
            summary: "Ставим агента и проверяем, что он видит проект",
            duration: 780,
            body: `
              <h2>Что такое Harness</h2>
              <p>DeepSeek Harness - агент, который читает проект, пишет код и запускает команды. Ты ставишь задачу словами, он предлагает шаги и проверяет результат.</p>
              <h2>Что понадобится</h2>
              <ol>
                <li>Ноутбук и терминал.</li>
                <li>Аккаунт DeepSeek.</li>
                <li>Папка проекта.</li>
              </ol>
              <h2>Первый запуск</h2>
              <ol>
                <li>Создай папку проекта.</li>
                <li>Открой её в терминале.</li>
                <li>Запусти Harness.</li>
                <li>Попроси: «Посмотри, что в папке, и предложи структуру лендинга».</li>
              </ol>
              <h2>Проверка</h2>
              <p>Агент должен назвать файлы, которые видит. Если он отвечает «папка пустая» - значит, запущен не там.</p>
              <blockquote><p>Не давай агенту доступ к чужим проектам и секретам. Работай в отдельной папке.</p></blockquote>
            `,
          },
        ],
      },
      {
        title: "Сайт и бот",
        lessons: [
          {
            id: "sayt-pervyy-ekran",
            title: "Сайт: первый экран",
            summary: "Собираем страницу и публикуем ссылку",
            duration: 920,
            body: `
              <h2>Формула задачи</h2>
              <p>Контекст + цель + ограничения + проверка.</p>
              <h2>Пример</h2>
              <blockquote><p>«В папке landing лежит каркас. Собери первый экран: заголовок, одно предложение, кнопка. Не меняй style.css. Проверь на ширине 390px».</p></blockquote>
              <h2>Собираем</h2>
              <p>Попроси агента собрать простую структуру: страница, стили, скрипт. Дальше - по секциям: первый экран, доказательства, оффер, кнопка.</p>
              <h2>Публикация</h2>
              <ol>
                <li>Собери папку проекта.</li>
                <li>Загрузи её на Netlify перетаскиванием.</li>
                <li>Получи ссылку.</li>
                <li>Открой ссылку на телефоне.</li>
              </ol>
              <h2>Чек-лист</h2>
              <ul>
                <li>Текст читается на телефоне.</li>
                <li>Кнопка ведёт туда, куда обещает.</li>
                <li>Нет паролей и ключей в файлах.</li>
                <li>Есть favicon и title.</li>
              </ul>
            `,
          },
          {
            id: "bot-pervyy-scenariy",
            title: "Бот: первый сценарий",
            summary: "Собираем простого Telegram-бота",
            duration: 840,
            body: `
              <h2>Что такое бот</h2>
              <p>Бот - это программа, которая отвечает в Telegram. Сначала у неё есть сценарий, потом код.</p>
              <h2>Сценарий</h2>
              <ol>
                <li>Пользователь нажимает /start.</li>
                <li>Бот здоровается и спрашивает, что нужно.</li>
                <li>Пользователь выбирает вариант.</li>
                <li>Бот отвечает и предлагает следующий шаг.</li>
              </ol>
              <h2>Собираем</h2>
              <p>Попроси агента собрать простого бота по этому сценарию. Сначала проверь текст, потом код.</p>
              <h2>Токен</h2>
              <p>Токен бота - это пароль. Не храни его в коде и не показывай на видео. Положи в переменные окружения.</p>
              <h2>Проверка</h2>
              <ul>
                <li>Бот отвечает на /start.</li>
                <li>Кнопки ведут туда, куда обещают.</li>
                <li>Ошибка не ломает весь сценарий.</li>
              </ul>
              <blockquote><p>Сначала сценарий на бумаге, потом код. Не наоборот.</p></blockquote>
            `,
          },
        ],
      },
    ],
  },
  {
    id: "qwen",
    title: "Инструменты на Qwen",
    subtitle: "Второй трек: Qwen Coder, Codex и Antigravity",
    description:
      "Учимся работать с Qwen Coder, собирать инструмент для работы и проверять результат в Codex и Antigravity. Один проект, три инструмента.",
    price: 7900,
    modules: [
      {
        title: "Инструмент",
        lessons: [
          {
            id: "qwen-vtoroy-agent",
            title: "Qwen Coder: второй агент",
            summary: "Ставим второй инструмент и проверяем вход",
            duration: 640,
            body: `
              <h2>Зачем второй агент</h2>
              <p>Один инструмент быстро закрепляет свои привычки. Второй нужен, чтобы сравнить подход и не зависеть от одного сервиса.</p>
              <h2>Установка</h2>
              <p>Поставь Qwen Coder по официальной инструкции. Проверь: агент запускается, видит рабочую папку и может прочитать файл.</p>
              <h2>Первый запуск</h2>
              <p>Попроси Qwen Coder описать структуру проекта и предложить один маленький шаг. Не давай ему сразу весь проект.</p>
              <blockquote><p>Сначала доступ, потом удобство. Не наоборот.</p></blockquote>
            `,
          },
          {
            id: "instrument-dlya-raboty",
            title: "Инструмент для работы",
            summary: "Собираем маленькую вещь, которая экономит время",
            duration: 720,
            body: `
              <h2>Что собрать</h2>
              <ul>
                <li>Чек-лист для повторяющейся задачи.</li>
                <li>Калькулятор стоимости.</li>
                <li>Генератор письма.</li>
                <li>Таблицу с подсказками.</li>
              </ul>
              <h2>Задача для Qwen</h2>
              <blockquote><p>«Собери один экран: поле ввода, кнопка, результат. Без регистрации. Проверь на телефоне».</p></blockquote>
              <h2>Проверка</h2>
              <ul>
                <li>Инструмент решает одну задачу.</li>
                <li>Им можно пользоваться с телефона.</li>
                <li>Результат можно скопировать или сохранить.</li>
              </ul>
            `,
          },
        ],
      },
      {
        title: "Второй взгляд",
        lessons: [
          {
            id: "codex-proverka",
            title: "Codex: проверка",
            summary: "Как использовать второй инструмент, если он доступен",
            duration: 560,
            body: `
              <h2>Зачем</h2>
              <p>Codex можно взять как дополнительную проверку. Не как основной инструмент, а как второй взгляд на код и задачу.</p>
              <h2>Что попросить</h2>
              <ul>
                <li>Найти риск в изменениях.</li>
                <li>Проверить, что тесты не сломаны.</li>
                <li>Объяснить непонятный кусок кода.</li>
              </ul>
              <blockquote><p>Один проект - один основной агент. Второй подключается на проверку, а не переписывает всё заново.</p></blockquote>
            `,
          },
          {
            id: "antigravity-obzor",
            title: "Antigravity: обзор",
            summary: "Среда, где видно проект целиком",
            duration: 610,
            body: `
              <h2>Что это</h2>
              <p>Antigravity - среда от Google с агентом внутри. В курсе она нужна не как основной инструмент, а как способ посмотреть на проект целиком: файлы, экран, изменения.</p>
              <h2>Зачем смотреть</h2>
              <ul>
                <li>Видно, как связаны файлы и страницы.</li>
                <li>Проще показать результат другому человеку.</li>
                <li>Легче заметить, что агент сломал.</li>
              </ul>
              <h2>Осторожно</h2>
              <p>Если инструмент недоступен в твоём регионе или требует аккаунт, который не подходит, пропусти урок. Курс не держится на одном сервисе.</p>
              <blockquote><p>Инструмент - не цель. Цель - работающий проект.</p></blockquote>
            `,
          },
        ],
      },
    ],
  },
];

const STORAGE_KEY = "neirospytnik-demo-v1";
const defaultState = {
  user: null,
  completed: ["zachem-spytnik"],
  qwenUnlocked: false,
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* приватный режим - просто живём без сохранения */
  }
}

function allLessons(track) {
  return track.modules.flatMap((module) => module.lessons);
}

function getTrack(id) {
  return TRACKS.find((track) => track.id === id) || TRACKS[0];
}

function isDone(id) {
  return state.completed.includes(id);
}

function isOpen(track) {
  return track.id === "deepseek" || state.qwenUnlocked;
}

function trackProgress(track) {
  const lessons = allLessons(track);
  const done = lessons.filter((lesson) => isDone(lesson.id)).length;
  return {
    lessons,
    done,
    total: lessons.length,
    percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0,
    next: lessons.find((lesson) => !isDone(lesson.id)) || null,
  };
}

function lessonsLabel(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} урок`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} урока`;
  return `${n} уроков`;
}

function modulesLabel(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} модуль`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} модуля`;
  return `${n} модулей`;
}

function money(n) {
  return `${n.toLocaleString("ru-RU")} ₽`;
}

function duration(n) {
  return n ? `${Math.round(n / 60)} мин` : "текст";
}

function progressHtml(track) {
  const progress = trackProgress(track);
  return `
    <div class="progress-wrap">
      <div class="progress" role="progressbar" aria-valuenow="${progress.percent}" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-fill" style="width:${progress.percent}%"></div>
      </div>
      <span class="progress-label">${progress.done} из ${progress.total}</span>
    </div>`;
}

function showView(id) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("is-active", view.id === id);
  });
}

function renderLanding() {
  renderLandingAuth();
  renderProgramSheet();
}

function renderLandingAuth() {
  const href = state.user ? "#/learn" : "#/login";
  const siteLogin = document.querySelector("#site-login");
  const heroCta = document.querySelector("#hero-cta");
  const ctaLogin = document.querySelector("#cta-login");

  if (siteLogin) {
    siteLogin.href = href;
    siteLogin.textContent = state.user ? "Мои курсы" : "Войти";
  }
  if (heroCta) {
    heroCta.href = href;
    heroCta.textContent = state.user ? "Мои курсы" : "Начать маршрут";
  }
  if (ctaLogin) {
    ctaLogin.href = href;
    ctaLogin.textContent = state.user ? "Открыть кабинет" : "Начать";
  }
}

function renderProgramSheet() {
  const holder = document.querySelector("#program-sheet");
  if (!holder) return;

  holder.innerHTML = `
    <div class="menu-top">
      <p class="menu-note">Программа курса. Доступ на год. Первый урок - без оплаты.</p>
    </div>
    ${TRACKS.map((track) => {
      const lessons = allLessons(track);
      return `
        <div class="menu-group">
          <div class="menu-group-head">
            <h3>${track.title}</h3>
            <span class="menu-price">${money(track.price)}</span>
          </div>
          <p class="menu-sub">${track.subtitle}</p>
          <ul class="menu-items">
            ${lessons.map((lesson) => `
              <li class="menu-item">
                <span class="menu-item-title">${lesson.title}</span>
                <span class="menu-dots" aria-hidden="true"></span>
                <span class="menu-item-time">${duration(lesson.duration)}</span>
                <span class="menu-item-note">${lesson.summary}</span>
              </li>`).join("")}
          </ul>
          <p class="menu-group-foot">
            ${lessonsLabel(lessons.length)} · доступ на год · ${track.id === "deepseek" ? "открыт в демо" : "после оплаты"}
          </p>
        </div>`;
    }).join("")}
    <p class="menu-foot">Вход через Telegram. Пароли не нужны.</p>`;
}

function renderLogin() {
  showView("view-login");
}

function renderApp(page, parts) {
  const userName = document.querySelector("#app-user-name");
  if (userName && state.user) userName.textContent = state.user.name;

  if (page === "learn") {
    renderDashboard();
  } else if (page === "course") {
    renderCourse(parts[1] || "deepseek");
  } else if (page === "lesson") {
    renderLesson(parts[1] || "deepseek", parts[2]);
  }

  showView("view-app");
}

function renderDashboard() {
  const track = TRACKS[0];
  const progress = trackProgress(track);
  const openCount = state.qwenUnlocked ? 2 : 1;
  const qwenProgress = trackProgress(TRACKS[1]);

  const nextText = progress.next
    ? `<p class="panel-next">Следующий урок: ${progress.next.title}</p>`
    : `<p class="panel-next">Все уроки отмечены. Курс пройден.</p>`;
  const nextAction = progress.next
    ? `<a class="button" href="#/lesson/${track.id}/${progress.next.id}">Открыть урок</a>`
    : `<a class="button" href="#/course/${track.id}">Открыть курс</a>`;

  const main = document.querySelector("#app-main");
  if (!main) return;

  main.innerHTML = `
    <div class="learn-page">
      <header class="page-head">
        <div>
          <h1>Твой маршрут</h1>
          <p class="page-sub">${state.user ? state.user.name : "Демо-ученик"} · ${progress.done} из ${progress.total} уроков · доступ открыт</p>
        </div>
        <a class="button" href="#/course/${track.id}">Продолжить</a>
      </header>

      <div class="count-row">
        <div class="count"><span>Треков открыто</span><strong>${openCount}</strong><small>из ${TRACKS.length}</small></div>
        <div class="count"><span>Уроков всего</span><strong>${progress.total}</strong><small>в открытом треке</small></div>
        <div class="count"><span>Пройдено</span><strong>${progress.done}</strong><small>отмечено вручную</small></div>
        <div class="count"><span>Осталось</span><strong>${Math.max(progress.total - progress.done, 0)}</strong><small>до конца</small></div>
      </div>

      <div class="home-grid">
        <section class="panel panel-main">
          <div class="panel-head"><h2>Продолжить</h2><span class="panel-percent">${progress.percent}%</span></div>
          <p class="panel-course">${track.title}</p>
          ${nextText}
          ${progressHtml(track)}
          ${nextAction}
        </section>

        <aside class="panel panel-side">
          <h2>Доступ</h2>
          <p class="access-status">Открыт</p>
          <p class="panel-note">Без срока</p>
          <a href="#/course/${track.id}" class="text-link">Программа</a>
        </aside>
      </div>

      <section class="panel panel-courses">
        <div class="panel-head"><h2>Программа</h2><span class="panel-count">${TRACKS.length}</span></div>
        <div class="course-list">
          ${TRACKS.map((item) => {
            const itemProgress = item.id === "deepseek" ? progress : qwenProgress;
            const open = item.id === "deepseek" || state.qwenUnlocked;
            return `
              <a class="course-row" href="#/course/${item.id}">
                <span class="course-row-title">${item.title}</span>
                <span class="course-row-meta">${lessonsLabel(allLessons(item).length)} · ${money(item.price)}</span>
                <span class="course-row-status">${open ? "Открыт" : "Закрыт"}</span>
                <span class="course-row-percent">${itemProgress.percent}%</span>
              </a>`;
          }).join("")}
        </div>
      </section>
    </div>`;
}

function paywallHtml(track) {
  return `
    <section class="paywall">
      <h2>Курс закрыт</h2>
      <p>Доступ открывается после оплаты. В демо можно открыть доступ и посмотреть, как устроены уроки.</p>
      <button class="button" type="button" data-unlock="${track.id}">Открыть демо-доступ</button>
    </section>`;
}

function renderCourse(trackId) {
  const track = getTrack(trackId);
  const lessons = allLessons(track);
  const progress = trackProgress(track);
  const access = isOpen(track);
  const next = progress.next;
  const main = document.querySelector("#app-main");
  if (!main) return;

  main.innerHTML = `
    <div class="course-page">
      <a class="back-link" href="#/learn">← Мои курсы</a>

      <header class="course-head">
        <div class="course-head-copy">
          <h1>${track.title}</h1>
          <p class="course-sub">${track.description}</p>
          <p class="course-meta">${modulesLabel(track.modules.length)} · ${lessonsLabel(lessons.length)} · ${money(track.price)}</p>
        </div>
        <div class="course-head-side">
          ${progressHtml(track)}
          <p class="course-access">${access ? "Доступ открыт" : "Доступ закрыт"}</p>
          ${access && next ? `<a class="button" href="#/lesson/${track.id}/${next.id}">Продолжить</a>` : ""}
        </div>
      </header>

      ${!access ? paywallHtml(track) : ""}

      <div class="syllabus">
        ${track.modules.map((module) => `
          <section class="module">
            <div class="module-head">
              <h2>${module.title}</h2>
              <span class="module-count">${lessonsLabel(module.lessons.length)}</span>
            </div>
            <div class="module-lessons">
              ${module.lessons.map((lesson) => {
                const accessible = access;
                const done = isDone(lesson.id);
                const status = done ? "Пройден" : accessible ? "Открыт" : "Закрыт";
                const content = `
                  <span class="lesson-row-title">${lesson.title}</span>
                  <span class="lesson-row-meta">${lesson.summary} · ${duration(lesson.duration)}</span>
                  <span class="lesson-row-status ${done ? "is-done" : ""}">${status}</span>`;
                return accessible
                  ? `<a class="lesson-row" href="#/lesson/${track.id}/${lesson.id}">${content}</a>`
                  : `<div class="lesson-row is-locked">${content}</div>`;
              }).join("")}
            </div>
          </section>`).join("")}
      </div>
    </div>`;
}

function renderLesson(trackId, lessonId) {
  const track = getTrack(trackId);
  const lessons = allLessons(track);
  const lesson = lessons.find((item) => item.id === lessonId) || lessons[0];
  const module = track.modules.find((item) => item.lessons.some((entry) => entry.id === lesson.id));
  const index = lessons.indexOf(lesson);
  const access = isOpen(track);
  const done = isDone(lesson.id);
  const progress = trackProgress(track);
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;
  const main = document.querySelector("#app-main");
  if (!main) return;

  const body = access
    ? `
      <div class="video-placeholder">
        <p class="video-mark">Видео</p>
        <div>
          <p class="video-label">Kinescope</p>
          <p class="video-note">Плеер появится здесь, когда в уроке будет ID видео.</p>
        </div>
      </div>
      <div class="markdown">${lesson.body}</div>
      <div class="lesson-actions">
        <button class="button ${done ? "button-done" : ""}" type="button" data-complete="${lesson.id}" ${done ? "disabled" : ""}>
          ${done ? "Урок завершён" : "Завершить урок"}
        </button>
        <div class="lesson-pager">
          ${prev ? `<a class="button button-ghost" href="#/lesson/${track.id}/${prev.id}">← Назад</a>` : ""}
          ${next ? `<a class="button button-ghost" href="#/lesson/${track.id}/${next.id}">Следующий →</a>` : ""}
        </div>
      </div>`
    : paywallHtml(track);

  main.innerHTML = `
    <div class="lesson-page">
      <div class="lesson-layout">
        <article class="lesson-content">
          <a class="back-link" href="#/course/${track.id}">← ${track.title}</a>
          <p class="lesson-meta">${module.title} · урок ${index + 1} из ${lessons.length} · ${duration(lesson.duration)}</p>
          <h1>${lesson.title}</h1>
          <p class="lesson-summary">${lesson.summary}</p>
          ${body}
        </article>

        <aside class="lesson-toc">
          <div class="toc-head"><h2>Содержание</h2><span>${progress.done} из ${progress.total}</span></div>
          ${progressHtml(track)}
          ${track.modules.map((item) => `
            <div class="toc-group">
              <p class="toc-title">${item.title}</p>
              ${item.lessons.map((entry) => {
                const accessible = access;
                const current = entry.id === lesson.id;
                const entryDone = isDone(entry.id);
                return accessible
                  ? `<a class="toc-item ${current ? "is-current" : ""} ${entryDone ? "is-done" : ""}" href="#/lesson/${track.id}/${entry.id}"><span class="toc-dot" aria-hidden="true"></span><span>${entry.title}</span></a>`
                  : `<span class="toc-item is-locked"><span class="toc-dot" aria-hidden="true"></span><span>${entry.title}</span></span>`;
              }).join("")}
            </div>`).join("")}
        </aside>
      </div>
    </div>`;
}

function route() {
  const hash = location.hash || "#/";

  if (!hash.startsWith("#/")) {
    renderLanding();
    showView("view-landing");
    return;
  }

  const parts = hash.slice(2).split("/").filter(Boolean);
  const page = parts[0] || "";

  if (page === "login") {
    renderLogin();
    window.scrollTo(0, 0);
    return;
  }

  if (["learn", "course", "lesson"].includes(page)) {
    if (!state.user) {
      location.hash = "#/login";
      return;
    }
    document.querySelectorAll("details.app-mobile").forEach((details) => {
      details.open = false;
    });
    renderApp(page, parts);
    window.scrollTo(0, 0);
    return;
  }

  renderLanding();
  showView("view-landing");
  window.scrollTo(0, 0);
}

document.addEventListener("submit", (event) => {
  if (event.target.id !== "demo-form") return;
  event.preventDefault();
  const input = document.querySelector("#demo-name");
  const name = (input.value || "").trim().slice(0, 60) || "Демо-ученик";
  state.user = { name };
  state.completed = state.completed.length ? state.completed : ["zachem-spytnik"];
  saveState();
  location.hash = "#/learn";
});

document.addEventListener("click", (event) => {
  const unlock = event.target.closest("[data-unlock]");
  if (unlock) {
    state.qwenUnlocked = true;
    saveState();
    route();
    return;
  }

  const complete = event.target.closest("[data-complete]");
  if (complete) {
    const id = complete.getAttribute("data-complete");
    if (!isDone(id)) {
      state.completed.push(id);
      saveState();
      route();
    }
    return;
  }

  const logout = event.target.closest("[data-logout]");
  if (logout) {
    state.user = null;
    saveState();
    location.hash = "#/";
    route();
    return;
  }

  if (event.target.closest("#bot-demo")) {
    alert("В статическом демо вход через бота не подключён. Используй демо-вход.");
  }
});

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);
