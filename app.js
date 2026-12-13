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

function icon(name) {
  return `<i class="icon ${name}" aria-hidden="true"></i>`;
}

function progressHtml(track, label = true) {
  const p = trackProgress(track);
  return `<div class="progress-wrap">
    <div class="progress" role="progressbar" aria-label="Прогресс трека" aria-valuenow="${p.percent}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-fill" style="width:${p.percent}%"></div>
    </div>
    ${label ? `<span class="progress-label">Пройдено уроков: ${p.done} из ${p.total}</span>` : ""}
  </div>`;
}

function showView(id) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("is-active",view.id === id));
  document.querySelector(".profile").open = false;
}

function renderLanding() {
  const enter = state.user ? "#/learn" : "#/login";
  document.querySelector("#site-login").href = enter;
  document.querySelector("#cta-login").href = enter;
  const start = document.querySelector("#hero-cta");
  start.href = state.user ? enter : "#/login/first";
  start.innerHTML = (state.user ? "Мои курсы" : "Первый урок бесплатно") + " " + icon("arrow");
  document.querySelectorAll(".previews a").forEach((a,i) => a.href = !state.user ? enter : i ? "#/lesson/deepseek/ustanovka-harness" : enter);
  document.querySelector("#program-sheet").innerHTML = TRACKS.map((track,i) => `
    <article class="track">
      <p class="kicker">Трек ${String(i+1).padStart(2,"0")}</p>
      <h3>${track.title}</h3>
      <ul>${allLessons(track).map(lesson => `
        <li><strong>${lesson.title}</strong><small>${duration(lesson.duration)}</small><p>${lesson.summary}</p></li>
      `).join("")}</ul>
      <div class="track-foot">
        <strong>${money(track.price)}</strong>
        <a class="jump" href="${state.user ? "#/course/" + track.id : enter}">
          ${state.user && isOpen(track) ? "Открыть трек" : "Посмотреть в демо"} ${icon("arrow")}
        </a>
      </div>
    </article>`).join("");
}

function step(track,lesson,i,current,list = false) {
  const done = isDone(lesson.id);
  const open = isOpen(track);
  const mark = !open ? icon("lock") : done ? icon("check") : current ? icon("play") : i + 1;
  const classes = "step" + (current ? " active" : "") + (done ? " done" : "");
  const content = `<span class="marker" aria-hidden="true">${mark}</span>
    <span>${lesson.title}</span>
    ${list ? `<small>${done ? "Пройдено" : duration(lesson.duration)}</small>${icon("right")}` : ""}`;
  return open
    ? `<a class="${classes}" href="#/lesson/${track.id}/${lesson.id}" ${current ? 'aria-current="step"' : ""} aria-label="${lesson.title}${done ? ", пройдено" : ""}">${content}</a>`
    : `<span class="${classes} is-locked">${content}</span>`;
}

const lastPosition = new Map();
function renderOrbit(track, lessons, index) {
  const point = i => {
    const t = lessons.length < 2 ? 0.5 : 0.1 + 0.79 * i / (lessons.length - 1);
    return { left: t * 100 + "%", top: (255 - 285 * t + 117 * t * t) / 3 + "%" };
  };
  const pos = index < 0 ? lessons.length - 1 : index;
  const orbit = document.querySelector(".orbit");
  lessons.forEach((item,i) => {
    const node = document.createElement("span");
    node.className = "node" + (isDone(item.id) ? " passed" : i === index ? " now" : "");
    if (isDone(item.id)) node.innerHTML = icon("check");
    Object.assign(node.style,point(i));
    orbit.append(node);
  });
  const probe = orbit.querySelector(".probe");
  Object.assign(probe.style, point(pos));
  const start = lastPosition.get(track.id);
  if (start < pos && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const frames = Array.from({ length: 21 }, (_,i) => point(start + (pos - start) * i / 20));
    probe.animate(frames, { duration: 950, easing: "ease-in-out" });
  }
  lastPosition.set(track.id,pos);
}

function renderDashboard() {
  const track = TRACKS.find(t => isOpen(t) && trackProgress(t).next) || TRACKS[0];
  const { lessons, next, done } = trackProgress(track);
  const index = lessons.indexOf(next);
  document.querySelector("#app-main").innerHTML = `
    <section class="journey sky">
      <div class="wrap">
        <div class="current">
          <p class="kicker">Трек ${String(TRACKS.indexOf(track)+1).padStart(2,"0")}${next ? "　/　Урок " + (index+1) + " из " + lessons.length : ""}</p>
          <h1>${next ? next.title : "Трек пройден!"}</h1>
          <p class="summary">${next ? next.summary : "Все уроки отмечены. К ним можно вернуться в любой момент."}</p>
          <div class="actions">
            <a class="button" href="${next ? "#/lesson/" + track.id + "/" + next.id : "#/course/" + track.id}">
              ${icon(next ? "play" : "arrow")}${next ? (done ? "Продолжить урок" : "Начать урок") : "Повторить уроки"}
            </a>
            ${next && next.duration ? `<span class="duration">${icon("clock")}${duration(next.duration)}</span>` : ""}
          </div>
        </div>
        <div class="orbit" aria-hidden="true">
          <svg viewBox="0 0 800 300" preserveAspectRatio="none"><path d="M0 255 Q400 112.5 800 87"></path></svg>
          <span class="probe${next ? "" : " landed"}"><span class="art satellite"></span></span>
        </div>
      </div>
    </section>
    <div class="wrap learning">
      <section>
        <header class="list-head"><h2><a href="#/course/${track.id}">${track.title}</a></h2>${progressHtml(track)}</header>
        ${lessons.map((item,i) => step(track,item,i,index===i,true)).join("")}
      </section>
      ${TRACKS.filter(t => track !== t).map(t => {
        const p = trackProgress(t);
        return `<a class="other" href="#/course/${t.id}">
          <span class="art ${t === TRACKS[0] ? "computer" : "calculator"}" aria-hidden="true"></span>
          <h2>${t.title}</h2>
          <span class="access">${isOpen(t) ? p.done + " из " + p.total : icon("lock") + " Доступ закрыт"}</span>
          ${icon("right")}
        </a>`;
      }).join("")}
    </div>`;
  renderOrbit(track, lessons, index);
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
    <div class="course-page wrap">
      <a class="back-link" href="#/learn">${icon("back")} Мои курсы</a>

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

function renderLesson(trackId, lessonId, preserveScroll = false) {
  const track = getTrack(trackId);
  const { lessons, done, total } = trackProgress(track);
  const lesson = lessons.find(item => item.id === lessonId) || lessons[0];
  const index = lessons.indexOf(lesson);
  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  const access = isOpen(track);
  const complete = isDone(lesson.id);
  const harness = lesson.id === "ustanovka-harness";
  const art = {
    "zachem-spytnik": "satellite", "sayt-pervyy-ekran": "computer", "bot-pervyy-scenariy": "plane",
    "qwen-vtoroy-agent": "computer", "instrument-dlya-raboty": "calculator",
    "codex-proverka": "calculator", "antigravity-obzor": "satellite",
  };
  const y = window.scrollY;
  document.querySelector("#app-main").innerHTML = `
    <div class="lesson-layout wrap">
      <article>
        <a class="back-link" href="#/course/${track.id}">${icon("back")}${track.title}</a>
        <p class="kicker">Урок ${index + 1} из ${total}${lesson.duration ? " • " + duration(lesson.duration) : ""}</p>
        <h1>${lesson.title}</h1>
        <p class="lesson-summary">${lesson.summary}</p>
        ${access ? `
          <div class="video-frame sky ${harness ? "harness" : "poster"}" data-lesson="${lesson.id}">
            ${harness ? "" : `<span class="art ${art[lesson.id] || "satellite"}" aria-hidden="true"></span>`}
            <button class="read" type="button" data-notes>К тексту урока ${icon("south")}</button>
          </div>
          <div class="markdown" id="notes">${lesson.body}</div>` : paywallHtml(track)}
      </article>
      <aside class="lesson-toc">
        <div class="toc-head"><h2>Содержание</h2><span>${done} из ${total}</span></div>
        ${progressHtml(track,false)}
        <nav aria-label="Уроки трека">${lessons.map((item,i) => step(track,item,i,index===i)).join("")}</nav>
        ${access ? `<div class="lesson-actions">
          <button class="button ${complete ? "button-done" : ""}" type="button" data-complete="${lesson.id}" ${complete ? "disabled" : ""}>
            ${icon("check")}${complete ? "Урок завершён" : "Завершить урок"}
          </button>
          ${done === total ? `<p class="celebrate" role="status">${icon("sparkle")} Трек пройден!</p>` : ""}
          <div class="pager">
            ${prev ? `<a href="#/lesson/${track.id}/${prev.id}">${icon("back")} Назад</a>` : ""}
            ${next && done < total ? `<a href="#/lesson/${track.id}/${next.id}">Следующий урок ${icon("arrow")}</a>`
              : `<a href="#/learn">Мои курсы ${icon("arrow")}</a>`}
          </div>
        </div>` : ""}
      </aside>
    </div>`;
  if (preserveScroll) window.scrollTo({ top: y, behavior: "instant" });
}

function route() {
  const hash = location.hash || "#/";
  const [page,track,lesson] = hash.slice(2).split("/");
  if (!hash.startsWith("#/") || !page) {
    showView("view-landing");
    renderLanding();
    if (!hash.startsWith("#/")) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
  } else if (page === "login") {
    if (state.user) { location.hash = "#/learn"; return; }
    showView("view-login");
    document.querySelector(".pass h2").textContent = track === "first" ? "Первый урок" : "Личный кабинет";
  } else {
    if (!state.user) { location.hash = "#/login"; return; }
    showView("view-app");
    document.querySelector("#app-user-name").textContent = state.user.name;
    document.querySelector(".avatar").textContent = state.user.name.slice(0,1).toUpperCase();
    if (page === "lesson") renderLesson(track,lesson);
    else if (page === "course") renderCourse(track);
    else renderDashboard();
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.addEventListener("submit", event => {
  if (event.target.id !== "demo-form") return;
  event.preventDefault();
  const name = document.querySelector("#demo-name").value.trim().slice(0,60) || "Демо-ученик";
  state.user = { name };
  saveState();
  location.hash = location.hash === "#/login/first" ? "#/lesson/deepseek/zachem-spytnik" : "#/learn";
});

document.addEventListener("click", event => {
  const [page,track,lesson] = location.hash.slice(2).split("/");
  if (event.target.closest("[data-unlock]")) {
    state.qwenUnlocked = true;
    saveState();
    route();
  } else if (event.target.closest("[data-complete]") && page === "lesson" && isOpen(getTrack(track))) {
    const id = event.target.closest("[data-complete]").dataset.complete;
    if (!isDone(id)) {
      state.completed.push(id);
      saveState();
      renderLesson(track,lesson,true);
    }
  } else if (event.target.closest("[data-notes]")) {
    document.getElementById("notes")?.scrollIntoView();
  } else if (event.target.closest("[data-logout]")) {
    state.user = null;
    saveState();
    location.hash = "#/";
  }
});

window.addEventListener("hashchange", route);
window.addEventListener("DOMContentLoaded", route);
