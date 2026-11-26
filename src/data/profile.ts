import sonoraImg from '../assets/images/project_pulse_telemetry_1795728045949.jpg';
import gatewayImg from '../assets/images/project_monolith_cli_1795728043688.jpg';
import detectorImg from '../assets/images/project_grid_engine_1795728042935.jpg';
import projectorImg from '../assets/images/project_kinetik_ui_1795728042971.jpg';

export interface ProjectItem {
  id: string;
  index: string;
  total: string;
  title: string;
  category: string;
  year: string;
  verdict: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  repoLabel: string;
  repoUrl: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  layout: 'feature' | 'split' | 'inverted';
}

export interface LabRepoItem {
  code: string;
  name: string;
  language: string;
  year: string;
  note: string;
  url: string;
}

export interface PrincipleItem {
  paragraph: string;
  title: string;
  marginNote: string;
  description: string;
}

export interface TechSpecRow {
  category: string;
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  displayValue: string;
  href: string;
  copyable: boolean;
  external?: boolean;
}

export const PROFILE = {
  identity: {
    name: 'Даниил Гуржий',
    handle: 'asakue',
    role: 'Инженер-разработчик',
    studioTag: 'Личная мастерская кода и интерфейсов',
    statusText: 'Беру задачи',
    coordinates: '47.23°N 39.72°E',
    city: 'Ростов-на-Дону',
    publicReposCount: '26',
    timezone: 'Europe/Moscow',
    timezoneLabel: 'MSK',
    githubUrl: 'https://github.com/asakue',
    repoSourceUrl: 'https://github.com/asakue/portfolio',
    copyrightYear: '2026',
  },

  nav: [
    { index: '01', label: 'Работы', href: '#projects' },
    { index: '02', label: 'Ководство', href: '#principles' },
    { index: '03', label: 'Спецификации', href: '#specs' },
    { index: '04', label: 'Связь', href: '#contacts' },
  ],

  hero: {
    clicheCrossed: 'Passionate developer, turning ideas into reality',
    clicheReplacement: 'Инженер, который просто делает рабочий софт',
    line1Prefix: 'Делаю софт,',
    line2Prefix: 'который ',
    line2Italic: 'не бесит',
    line2Suffix: '.',
    line3: 'Без воды и глянца.',
    subtitle:
      'Собираю веб-интерфейсы, сетевые прокси на Go, десктоп-утилиты и системы компьютерного зрения. Не продаю воздух — отдаю код, который держит нагрузку и не разваливается через месяц.',
    crimsonTag: 'ПРИНЦИП СБОРКИ',
    crimsonStatement: 'Быстро. Жёстко. По делу. Ноль лишних слоёв.',
    interludeQuote: 'Хороший интерфейс не просит внимания.',
    interludeAccent: 'Он делает работу.',
    facts: [
      {
        label: 'СПЕЦИАЛИЗАЦИЯ',
        value: 'Full-Stack · Системный бэкенд · Прикладной ML',
      },
      {
        label: 'ИНСТРУМЕНТАРИЙ',
        value: 'TypeScript · Go · Python · C++ · React · Next.js',
      },
      {
        label: 'БАЗА И ФОРМАТ',
        value: 'Ростов-на-Дону (UTC+3) · Удалённо по всему миру',
      },
    ],
  },

  projects: [
    {
      id: 'sonora',
      index: '01',
      total: '04',
      title: 'Sonora',
      category: 'Аудиоплеер · Web & Desktop',
      year: '2026',
      verdict: 'Собственный стриминг-прокси + 5-полосный EQ без лагов перемотки',
      summary:
        'Hi-Fi плеер с каталогом SoundCloud v2, персональным радио MildWave, 5-полосным эквалайзером и 3D-стерео.',
      problem:
        'Сторонние веб-плееры под SoundCloud обрывают перемотку треков, перегружены мусорными панелями и не дают управлять звуком.',
      solution:
        'Написал свой прокси с поддержкой Progressive MP3, HLS и HTTP 206 Range, собрал 5-полосный эквалайзер, 3D-сцену и мгновенный поиск по Ctrl+K.',
      architecture:
        'React + TypeScript + Tailwind CSS на клиенте, FastAPI-прокси на Python, сборка под десктоп в Electron и веб-версия на Vercel.',
      stack: ['TypeScript', 'React', 'FastAPI', 'Electron', 'Tailwind', 'Vite'],
      metrics: [
        { label: 'Поток', value: 'HTTP 206 + HLS' },
        { label: 'Обработка', value: '5-Band EQ · 3D' },
        { label: 'Формат', value: 'Web & Desktop' },
      ],
      repoLabel: 'github.com/asakue/Sonora',
      repoUrl: 'https://github.com/asakue/Sonora',
      liveUrl: 'https://sonora-five-lac.vercel.app',
      image: sonoraImg,
      imageAlt:
        'Анодированный алюминиевый аудио-анализатор с монохромной волновой формой для проекта Sonora',
      layout: 'feature',
    },
    {
      id: 'api-key-gateway',
      index: '02',
      total: '04',
      title: 'API Key & Rate-Limiting Gateway',
      category: 'Инфраструктура · Reverse Proxy',
      year: '2026',
      verdict: 'Обратный прокси на Go с задержкой меньше 2–5 мс',
      summary:
        'Высокопроизводительный шлюз контроля доступа с SHA-256 ключами, Sliding Window лимитами и панелью на Next.js.',
      problem:
        'Микросервисам нужны единая проверка ключей, месячные квоты и жёсткий лимит запросов без потери пропускной способности.',
      solution:
        'Собрал обратный прокси на Go с атомарным Sliding Window на Redis + Lua, двухуровневым L1/L2 кешем и асинхронной телеметрией.',
      architecture:
        'Go Reverse Proxy, Lua-скрипты в Redis, PostgreSQL для биллинга квот и административный интерфейс на Next.js.',
      stack: ['Go', 'TypeScript', 'Next.js', 'Redis', 'Lua', 'PostgreSQL', 'Docker'],
      metrics: [
        { label: 'Задержка', value: '< 2–5 мс' },
        { label: 'Лимиты', value: 'Sliding Window' },
        { label: 'Кеш', value: 'L1 / L2' },
      ],
      repoLabel: 'github.com/asakue/API-Key-Rate-Limiting-Gateway',
      repoUrl: 'https://github.com/asakue/API-Key-Rate-Limiting-Gateway',
      image: gatewayImg,
      imageAlt:
        'Схема архитектуры обратного прокси API Key Rate-Limiting Gateway на графитовом ноутбуке',
      layout: 'split',
    },
    {
      id: 'object-detector',
      index: '03',
      total: '04',
      title: 'Object Detector',
      category: 'Computer Vision · ML',
      year: '2026',
      verdict: '80+ классов объектов, трекинг лиц и расчёт дистанции в реальном времени',
      summary:
        'Пайплайн компьютерного зрения на YOLOv8 и OpenCV с распознаванием лиц, сопровождением объектов и оценкой расстояния.',
      problem:
        'Учебные скрипты детекции обычно рисуют только рамки — без межкадрового трекинга, оценки дистанции и контроля FPS.',
      solution:
        'Объединил YOLOv8 (Ultralytics), каскады Хаара для лиц и глаз, трекинг между кадрами и геометрический расчёт расстояния до цели.',
      architecture:
        'Python + OpenCV видеопоток, инференс YOLOv8, модуль калибровки дистанции и детектор неизвестных объектов.',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'Ultralytics', 'Haar Cascades'],
      metrics: [
        { label: 'Детекция', value: '80+ классов' },
        { label: 'Режим', value: 'Real-Time CV' },
        { label: 'Геометрия', value: 'Оценка дистанции' },
      ],
      repoLabel: 'github.com/asakue/object-detector',
      repoUrl: 'https://github.com/asakue/object-detector',
      image: detectorImg,
      imageAlt:
        'Швейцарские измерительные инструменты и калибровочная сетка для Object Detector',
      layout: 'split',
    },
    {
      id: 'android-projector-optimizer',
      index: '04',
      total: '04',
      title: 'Android Projector Optimizer',
      category: 'Десктоп-утилита · ADB',
      year: '2026',
      verdict: 'Приводит в чувство бюджетные Android-проекторы в один клик',
      summary:
        'Open-source инструмент под Windows x64 для деблоата, ускорения и управления проекторами HY300 / Magcubic / Wanbo через ADB.',
      problem:
        'Дешёвые проекторы на Android TV из коробки забиты рекламой, тормозят на главном экране и неудобно настраиваются пультом.',
      solution:
        'Сделал понятную десктопную панель поверх ADB: вычищает системный мусор, ускоряет оболочку, ставит APK и зеркалирует экран.',
      architecture:
        'Десктопный клиент на JavaScript/HTML/CSS поверх автоматизированного ADB-моста с готовыми релизами под Windows x64.',
      stack: ['JavaScript', 'ADB', 'Android TV', 'HTML / CSS', 'Windows x64'],
      metrics: [
        { label: 'Лицензия', value: 'MIT' },
        { label: 'Железо', value: 'HY300 · Magcubic · Wanbo' },
        { label: 'Сборка', value: 'Windows x64' },
      ],
      repoLabel: 'github.com/asakue/android-projector-optimizer',
      repoUrl: 'https://github.com/asakue/android-projector-optimizer',
      image: projectorImg,
      imageAlt:
        'Минималистичная панель управления устройствами для Android Projector Optimizer',
      layout: 'inverted',
    },
  ] as ProjectItem[],

  labRepos: [
    {
      code: 'L-01',
      name: 'A-simple-nn-in-C-',
      language: 'C++',
      year: '2025',
      note: 'Нейронная сеть с backpropagation на чистом C++ без единой внешней библиотеки',
      url: 'https://github.com/asakue/A-simple-nn-in-C-',
    },
    {
      code: 'L-02',
      name: 'QUantum-calc',
      language: 'C++',
      year: '2026',
      note: 'Квантовый калькулятор на одном кубите: гейты Hadamard, Pauli X/Y/Z, повороты Rx/Ry/Rz',
      url: 'https://github.com/asakue/QUantum-calc',
    },
    {
      code: 'L-03',
      name: 'conv',
      language: 'Go',
      year: '2026',
      note: 'Быстрая терминальная CLI-утилита для конвертации форматов данных',
      url: 'https://github.com/asakue/conv',
    },
    {
      code: 'L-04',
      name: 'Orthodox-calendar',
      language: 'Kotlin',
      year: '2026',
      note: 'Полностью автономный православный календарь под Android с Пасхалией и виджетом',
      url: 'https://github.com/asakue/Orthodox-calendar',
    },
    {
      code: 'L-05',
      name: 'pixeltown1989',
      language: 'JavaScript',
      year: '2026',
      note: 'Олдскульный градостроительный симулятор на чистом JS и HTML5 Canvas',
      url: 'https://github.com/asakue/pixeltown1989',
    },
  ] as LabRepoItem[],

  principles: [
    {
      paragraph: '§ 01',
      title: 'Сначала смысл и архитектура, потом внешность',
      marginNote: 'Про форму и содержание',
      description:
        'Никакой градиент не спасёт кривую схему данных и тормозящий API. Работа начинается с честного ответа на вопрос «зачем это нужно пользователю и где узкое место».',
    },
    {
      paragraph: '§ 02',
      title: 'Знать, что происходит под капотом',
      marginNote: 'Про инженерную глубину',
      description:
        'Фреймворки меняются каждые два года, а алгоритмы, память и сети — нет. Поэтому рядом с React и Next.js у меня в репозиториях лежат прокси на Go и нейросеть на голом C++.',
    },
    {
      paragraph: '§ 03',
      title: 'Скорость — главный признак уважения',
      marginNote: 'Про миллисекунды',
      description:
        'Задержка прокси меньше 5 мс и стабильные 60 кадров в браузере говорят о качестве продукта громче любой презентации. Если интерфейс думает дольше человека — он сломан.',
    },
    {
      paragraph: '§ 04',
      title: 'Выбрасывать лишнее до релиза',
      marginNote: 'Про редактуру',
      description:
        'Идеальный инструмент выглядит так, будто из него уже нельзя убрать ни одной кнопки. Никакого визуального мусора, декоративных шкал и бессмысленных попапов.',
    },
  ] as PrincipleItem[],

  techSpecs: [
    {
      category: 'Языки',
      items: [
        { name: 'TypeScript / JavaScript', detail: 'Веб-приложения, интерфейсы, Node.js, Electron и десктоп-утилиты' },
        { name: 'Go / Python', detail: 'Reverse Proxy, CLI-инструменты, FastAPI, компьютерное зрение (YOLOv8, OpenCV)' },
        { name: 'C / C++ / C# / Rust / Kotlin', detail: 'Алгоритмы с нуля, квантовые и ML-вычисления, WinForms, Android' },
      ],
    },
    {
      category: 'Веб и бэкенд',
      items: [
        { name: 'React / Next.js / Vue / Angular', detail: 'SPA/SSR-интерфейсы, административные панели, модульные сетки' },
        { name: 'Tailwind CSS / Motion / Lenis', detail: 'Студийная типографика, пружинная физика, адаптивная вёрстка' },
        { name: 'Node.js / Express / FastAPI / Vite', detail: 'Стриминг-прокси, API-сервисы, оптимизация сборок' },
      ],
    },
    {
      category: 'Данные и среда',
      items: [
        { name: 'PostgreSQL / MySQL / MS SQL / Redis', detail: 'Схемы БД, L1/L2 кеширование, Lua-скрипты рейт-лимитов' },
        { name: 'Prisma / Drizzle / Supabase / Firebase', detail: 'Типизированные запросы, авторизация, быстрый продакшен' },
        { name: 'Docker / Git / GitHub Actions / Vercel', detail: 'Контейнеризация, автодеплой, CI-пайплайны' },
      ],
    },
    {
      category: 'Образование',
      items: [
        { name: 'ДГТУ · 2024 — н.в.', detail: 'Информационные технологии, Ростов-на-Дону' },
        { name: 'ДГТУ · 2022 — 2024', detail: 'Программное обеспечение вычислительной техники и автоматизированных систем' },
        { name: 'ДонНТУ (2021) · Mimo GmbH', detail: 'Полный курс C/C++, сертификации Full-Stack и Python Developer' },
      ],
    },
  ] as TechSpecRow[],

  contacts: [
    {
      id: 'telegram',
      label: 'TELEGRAM',
      value: '@asakueqq',
      displayValue: '@asakueqq',
      href: 'https://t.me/asakueqq',
      copyable: true,
      external: true,
    },
    {
      id: 'email',
      label: 'EMAIL',
      value: 'asakueqq@gmail.com',
      displayValue: 'asakueqq@gmail.com',
      href: 'mailto:asakueqq@gmail.com',
      copyable: true,
    },
    {
      id: 'github',
      label: 'GITHUB',
      value: 'https://github.com/asakue',
      displayValue: 'github.com/asakue',
      href: 'https://github.com/asakue',
      copyable: false,
      external: true,
    },
    {
      id: 'vk',
      label: 'VK',
      value: 'https://vk.com/asakueqq',
      displayValue: 'vk.com/asakueqq',
      href: 'https://vk.com/asakueqq',
      copyable: false,
      external: true,
    },
  ] as ContactItem[],
};
