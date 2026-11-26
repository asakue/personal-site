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
  gridSpan: 'wide' | 'narrow';
}

export interface PrincipleItem {
  index: string;
  title: string;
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

/**
 * Профиль GitHub: https://github.com/asakue
 * Все данные синхронизированы с реальными репозиториями и стеком Даниила Гуржия.
 */
export const PROFILE = {
  identity: {
    name: 'Даниил Гуржий',
    handle: 'asakue',
    role: 'Software & Design Engineer',
    statusText: 'Открыт к проектам',
    timezone: 'Europe/Moscow',
    timezoneLabel: 'MSK',
    githubUrl: 'https://github.com/asakue',
    repoSourceUrl: 'https://github.com/asakue/portfolio',
    copyrightYear: '2026',
  },

  nav: [
    { label: 'Проекты', href: '#projects' },
    { label: 'Подход', href: '#principles' },
    { label: 'Спецификации', href: '#specs' },
    { label: 'Контакты', href: '#contacts' },
  ],

  hero: {
    manifestoLines: [
      'Делаю цифровые продукты,',
      'которые решают задачи.',
      'Без лишнего шума.',
    ],
    subtitle:
      'Даниил Гуржий (asakue) — инженер на стыке веб-интерфейсов, бэкенд-инфраструктуры и прикладного ML. Проектирую быстрые веб-приложения, сетевые прокси на Go, утилиты автоматизации и системы компьютерного зрения.',
    facts: [
      {
        label: 'РОЛЬ',
        value: 'Software Engineer · Full-Stack & Systems',
      },
      {
        label: 'ФОКУС',
        value: 'Web Stack · Go / Backend · ML / CV · Автоматизация',
      },
      {
        label: 'ЛОКАЦИЯ / ФОРМАТ',
        value: 'Ростов-на-Дону · Удалённо (UTC+3)',
      },
    ],
  },

  projects: [
    {
      id: 'sonora',
      index: '01',
      total: '04',
      title: 'Sonora',
      category: 'Hi-Fi Аудиоплеер · Web & Desktop',
      year: '2026',
      summary:
        'Hi-Fi плеер с каталогом SoundCloud v2, умным персональным радио MildWave, 5-полосным эквалайзером и 3D-стерео.',
      problem:
        'Веб-плееры на базе SoundCloud часто обрывают перемотку треков, перегружены лишним интерфейсом и не дают контроля над обработкой звука.',
      solution:
        'Собрал собственный стриминг-прокси с поддержкой Progressive MP3, HLS и HTTP 206 Range, добавил аудио-движок с 5-полосным EQ, 3D-сценой и быстрым поиском по Ctrl+K.',
      architecture:
        'React + TypeScript + Tailwind CSS на клиенте, FastAPI-прокси на Python, упаковка под десктоп через Electron и деплой веб-версии на Vercel.',
      stack: ['TypeScript', 'React', 'Tailwind CSS', 'FastAPI', 'Electron', 'Vite'],
      metrics: [
        { label: 'Стриминг', value: 'HTTP 206 + HLS' },
        { label: 'Звук', value: '5-Band EQ · 3D' },
        { label: 'Платформы', value: 'Web & Desktop' },
      ],
      repoLabel: 'github.com/asakue/Sonora',
      repoUrl: 'https://github.com/asakue/Sonora',
      liveUrl: 'https://sonora-five-lac.vercel.app',
      image: sonoraImg,
      imageAlt:
        'Минималистичный алюминиевый аудио-контроллер с монохромным анализатором спектра для проекта Sonora',
      gridSpan: 'wide',
    },
    {
      id: 'api-key-gateway',
      index: '02',
      total: '04',
      title: 'API Key & Rate-Limiting Gateway',
      category: 'Инфраструктура · Reverse Proxy',
      year: '2026',
      summary:
        'Высокопроизводительный обратный прокси и шлюз контроля доступа с лимитами Sliding Window и панелью на Next.js.',
      problem:
        'Микросервисам нужна централизованная проверка API-ключей, биллинговые квоты и защита от всплесков трафика без просадки задержки.',
      solution:
        'Реализовал шлюз с задержкой менее 2–5 мс, безопасным SHA-256 хранением ключей, атомарным Sliding Window Rate Limiting на Redis + Lua и L1/L2 кешированием.',
      architecture:
        'Ядро прокси на Go, Lua-скрипты в Redis для лимитов, PostgreSQL для квот и асинхронная телеметрия с административной панелью на Next.js и TypeScript.',
      stack: ['Go', 'TypeScript', 'Next.js', 'Redis', 'Lua', 'PostgreSQL', 'Docker'],
      metrics: [
        { label: 'Задержка прокси', value: '< 2–5 мс' },
        { label: 'Алгоритм', value: 'Sliding Window' },
        { label: 'Кеширование', value: 'L1 / L2 Cache' },
      ],
      repoLabel: 'github.com/asakue/API-Key-Rate-Limiting-Gateway',
      repoUrl: 'https://github.com/asakue/API-Key-Rate-Limiting-Gateway',
      image: gatewayImg,
      imageAlt:
        'Графитовый ноутбук со схемой архитектуры обратного прокси API Key Rate-Limiting Gateway',
      gridSpan: 'narrow',
    },
    {
      id: 'object-detector',
      index: '03',
      total: '04',
      title: 'Object Detector',
      category: 'Computer Vision · ML',
      year: '2026',
      summary:
        'Real-time компьютерное зрение: детекция более 80 классов объектов, распознавание лиц и оценка дистанции с камеры.',
      problem:
        'Готовые демонстрации нейросетей редко объединяют детекцию объектов, межкадровый трекинг и геометрическую оценку расстояния в одном стабильном пайплайне.',
      solution:
        'Объединил модель YOLOv8 (Ultralytics), каскады Хаара для лиц и глаз, межкадровое сопровождение объектов и расчёт дистанции в реальном времени с мониторингом FPS.',
      architecture:
        'Python + OpenCV конвейер видеопотока, инференс YOLOv8, модуль калибровки расстояния и детекция неизвестных объектов между кадрами.',
      stack: ['Python', 'YOLOv8', 'OpenCV', 'Ultralytics', 'Haar Cascades'],
      metrics: [
        { label: 'Классы', value: '80+ объектов' },
        { label: 'Режим', value: 'Real-Time CV' },
        { label: 'Метрика', value: 'Оценка дистанции' },
      ],
      repoLabel: 'github.com/asakue/object-detector',
      repoUrl: 'https://github.com/asakue/object-detector',
      image: detectorImg,
      imageAlt:
        'Точные измерительные инструменты и калибровочная сетка для системы компьютерного зрения Object Detector',
      gridSpan: 'narrow',
    },
    {
      id: 'android-projector-optimizer',
      index: '04',
      total: '04',
      title: 'Android Projector Optimizer',
      category: 'Desktop Tool · ADB & Автоматизация',
      year: '2026',
      summary:
        'Open-source десктоп-утилита для деблоата, ускорения и удалённого управления бюджетными Android-проекторами по ADB.',
      problem:
        'Бюджетные проекторы на Android TV (HY300, HY320, Magcubic, Wanbo) поставляются с тяжёлыми оболочками, рекламой и тормозящим интерфейсом без удобного управления с ПК.',
      solution:
        'Создал единое Windows-приложение с подключением по ADB: удаление мусорных пакетов, тонкая оптимизация системы, установка приложений и зеркалирование экрана в один клик.',
      architecture:
        'Десктопный интерфейс на JavaScript/HTML/CSS поверх автоматизированного ADB-моста и системных скриптов с готовыми сборками под Windows x64.',
      stack: ['JavaScript', 'ADB', 'Android TV', 'HTML / CSS', 'Windows x64'],
      metrics: [
        { label: 'Лицензия', value: 'MIT Open Source' },
        { label: 'Устройства', value: 'HY300 / Magcubic / Wanbo' },
        { label: 'Платформа', value: 'Windows x64' },
      ],
      repoLabel: 'github.com/asakue/android-projector-optimizer',
      repoUrl: 'https://github.com/asakue/android-projector-optimizer',
      image: projectorImg,
      imageAlt:
        'Минималистичная панель управления устройствами на мониторе из анодированного алюминия для Android Projector Optimizer',
      gridSpan: 'wide',
    },
  ] as ProjectItem[],

  principles: [
    {
      index: '01',
      title: 'Сначала архитектура и задача, потом обёртка',
      description:
        'Будь то API-шлюз на Go, десктоп-утилита или веб-интерфейс — продукт начинается с чёткого потока данных, ограничений и реального сценария пользователя.',
    },
    {
      index: '02',
      title: 'Понимать систему до самого низа',
      description:
        'Пишу не только на уровне фреймворков: реализовывал нейросеть с backpropagation на чистом C++, CLI-инструменты на Go и квантовый симулятор без сторонних библиотек.',
    },
    {
      index: '03',
      title: 'Скорость и тактильность — часть функциональности',
      description:
        'Миллисекунды ответа бэкенда и 60 FPS в интерфейсе напрямую определяют, будет ли инструментом приятно пользоваться каждый день.',
    },
    {
      index: '04',
      title: 'Убирать лишнее до релиза',
      description:
        'Хороший инженерный продукт не прячется за визуальным шумом. Чистая сетка, понятная документация, предсказуемое поведение и открытый исходный код.',
    },
  ] as PrincipleItem[],

  techSpecs: [
    {
      category: 'Языки программирования',
      items: [
        { name: 'TypeScript / JavaScript', detail: 'Веб-приложения, интерфейсы, Node.js, десктоп-инструменты' },
        { name: 'Go / Python', detail: 'Высоконагруженные прокси, CLI-утилиты, FastAPI, ML / CV (YOLOv8, OpenCV)' },
        { name: 'C / C++ / C# / Rust / Kotlin', detail: 'Системное программирование, алгоритмы с нуля, WinForms, Android' },
      ],
    },
    {
      category: 'Frontend и Backend',
      items: [
        { name: 'React / Next.js / Vue / Angular', detail: 'Сложные SPA/SSR-интерфейсы, дашборды, адаптивные сетки' },
        { name: 'Tailwind CSS / Motion / Lenis', detail: 'Модульные дизайн-системы, плавная физика и типографика' },
        { name: 'Node.js / Express / FastAPI / Vite', detail: 'API-сервисы, проксирование потоков, оптимизация сборок' },
      ],
    },
    {
      category: 'Базы данных и инфраструктура',
      items: [
        { name: 'PostgreSQL / MySQL / MS SQL / Redis', detail: 'Проектирование схем, кеширование L1/L2, Lua-скрипты лимитов' },
        { name: 'Prisma / Drizzle / Supabase / Firebase', detail: 'Типизированная работа с данными, аутентификация, облачный деплой' },
        { name: 'Docker / Git / GitHub / Vercel', detail: 'Контейнеризация, релизные процессы, CI и автоматизация' },
      ],
    },
    {
      category: 'Образование и бэкграунд',
      items: [
        { name: 'ДГТУ (2024 — н.в.)', detail: 'Информационные технологии, Ростов-на-Дону' },
        { name: 'ДГТУ (2022 — 2024)', detail: 'Программное обеспечение вычислительной техники и автоматизированных систем' },
        { name: 'ДонНТУ (2021) · Mimo GmbH (2022–2024)', detail: 'Полный курс C/C++, сертификации Full-Stack и Python Developer' },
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
