<div align="center">

# мята. — лендинг семейной стоматологии

Одностраничный сайт клиники с 3D-зубом на WebGL, живым прайсом с калькулятором сметы и плавными анимациями.<br>
Быстрый, адаптивный, без сервера — собирается в статические файлы.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88ce02?logo=greensock&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-SDF_shader-990000?logo=webgl&logoColor=white)

<img src="docs/screenshots/desktop-hero.jpg" alt="Первый экран: заголовок «Лечим зубы всей семьёй без страха» и объёмный 3D-зуб" width="100%">

</div>

## О проекте

«Мята» — лендинг для семейной стоматологии в Москве. Задача сайта — за пару минут ответить на главные вопросы пациента: что лечат, сколько стоит, кто врачи, что говорят другие и как записаться.

- **Первое впечатление.** Объёмный зуб отрисован шейдером в реальном времени и поворачивается за курсором. Фон — мягкий мятный «туман», который движется при прокрутке.
- **Честные цены.** 30 услуг в 7 категориях, поиск по прайсу и смета, которая сама считает итог и платёж в рассрочку на 6 или 12 месяцев.
- **Доверие.** Карточки врачей со стажем, отзывы с Яндекс Карт, ПроДокторов и 2ГИС, ответы на частые вопросы.
- **Контакты.** Телефон в один клик, маршрут в Яндекс Картах и живой статус «Открыто сейчас · до 21:00» по московскому времени.

## Как выглядит

### Компьютер

| | |
|:---:|:---:|
| <img src="docs/screenshots/desktop-about.jpg" alt="О клинике"><br>**О клинике** — манифест, фото, счётчики | <img src="docs/screenshots/desktop-services.jpg" alt="Услуги"><br>**Услуги** — раскрывающиеся карточки |
| <img src="docs/screenshots/desktop-prices.jpg" alt="Цены и смета"><br>**Цены** — поиск, категории, смета | <img src="docs/screenshots/desktop-doctors.jpg" alt="Врачи"><br>**Врачи** — иллюстрированные портреты |
| <img src="docs/screenshots/desktop-reviews.jpg" alt="Отзывы"><br>**Отзывы** — рейтинг и бегущие ленты | <img src="docs/screenshots/desktop-contacts.jpg" alt="Контакты"><br>**Контакты** — статус работы и маршрут |

<img src="docs/screenshots/desktop-faq.jpg" alt="Частые вопросы и подвал сайта" width="100%">

### Телефон

Мобильная версия — не уменьшенная копия: услуги складываются в список, смета превращается в плавающую плашку, врачи листаются свайпом.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/mobile-hero.jpg" alt="Мобильная версия: первый экран" width="240"><br>Первый экран</td>
    <td align="center"><img src="docs/screenshots/mobile-services.jpg" alt="Мобильная версия: услуги" width="240"><br>Услуги</td>
    <td align="center"><img src="docs/screenshots/mobile-prices.jpg" alt="Мобильная версия: цены" width="240"><br>Цены</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/mobile-doctors.jpg" alt="Мобильная версия: врачи" width="240"><br>Врачи</td>
    <td align="center"><img src="docs/screenshots/mobile-contacts.jpg" alt="Мобильная версия: контакты" width="240"><br>Контакты</td>
    <td></td>
  </tr>
</table>

## Что внутри

| | |
|---|---|
| **Скорость** | ~150 КБ JS и ~17 КБ CSS в gzip. Шейдер встаёт на паузу вне экрана и в фоновой вкладке, сам снижает разрешение на слабых устройствах. Фото грузятся лениво, знак ₽ подгружается отдельным файлом на 0,6 КБ. |
| **Плавность** | Анимируются только `transform` и `opacity`. На тач-устройствах — нативная прокрутка без JS-эффектов, параллакс сделан на CSS. |
| **Доступность** | Учитывается системная настройка «Уменьшить движение»: анимации, параллакс и плавная прокрутка отключаются. Подписи для экранных дикторов, видимый фокус для навигации с клавиатуры. |
| **Надёжность** | Если WebGL недоступен, сайт работает без 3D-зуба. Строгий TypeScript, ESLint без ошибок. |
| **SEO** | Описание и превью для мессенджеров, разметка Schema.org (`Dentist`, `FAQPage`) для карточки в поиске, favicon, `robots.txt`. |

**Стек:** React 19 · TypeScript · Vite 8 · GSAP + ScrollTrigger · Lenis · WebGL 1 (SDF-шейдер без three.js) · CSS Modules.

## Как поменять тексты и цены

Весь текст сайта лежит в папке [`src/content/`](src/content) — компоненты трогать не нужно.

| Что меняем | Файл |
|---|---|
| Телефон, адрес, часы работы, первый экран, блок «О клинике», меню | [`clinic.ts`](src/content/clinic.ts) |
| Услуги на карточках | [`services.ts`](src/content/services.ts) |
| Прайс: категории, услуги, цены | [`prices.ts`](src/content/prices.ts) |
| Тексты калькулятора, сроки рассрочки | [`calculator.ts`](src/content/calculator.ts) |
| Врачи | [`doctors.ts`](src/content/doctors.ts) |
| Отзывы и рейтинги площадок | [`reviews.ts`](src/content/reviews.ts) |
| Частые вопросы | [`faq.ts`](src/content/faq.ts) |
| Заголовки блока контактов, подвал | [`contacts.ts`](src/content/contacts.ts) |
| Описание для поисковиков и превью ссылок | [`seo.ts`](src/content/seo.ts) |

Фото клиники — в [`public/images/`](public/images). Цвета и скругления — переменные в [`src/styles/tokens.css`](src/styles/tokens.css).

> [!IMPORTANT]
> Телефон, адрес, врачи и отзывы сейчас демонстрационные. Перед запуском замените их на настоящие: эти же данные уходят в разметку для поисковиков.

## Запуск

Нужен [Node.js](https://nodejs.org) 20.19+ или 22.12+.

```bash
npm install
```

```bash
npm run dev
```

Сайт откроется на `http://localhost:5173`.

| Команда | Что делает |
|---|---|
| `npm run dev` | Сервер разработки с мгновенным обновлением |
| `npm run build` | Сборка для публикации в папку `dist/` |
| `npm run preview` | Просмотр собранной версии |
| `npm run lint` | Проверка кода ESLint |
| `npm run typecheck` | Проверка типов TypeScript |

## Публикация

Сайт полностью статический: после `npm run build` содержимое папки `dist/` можно выложить на любой хостинг — Netlify, Vercel, GitHub Pages, Яндекс Object Storage или обычный nginx.

На хостинге стоит включить HTTPS и заголовки безопасности: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` и `frame-ancestors 'none'`.

## Структура

```
src/
├── content/      тексты, цены, врачи, отзывы — всё, что видит посетитель
├── sections/     блоки страницы: Hero, About, Services, Prices, Doctors, Reviews, Contacts, Faq, Footer, Preloader
├── components/   общие элементы: шапка, аккордеон
├── motion/       анимации: плавная прокрутка, появление, параллакс, счётчики, туман
├── gl/           WebGL: запуск шейдеров и шейдер 3D-зуба
├── lib/          форматирование цен и склонений
└── styles/       дизайн-токены, глобальные стили, шрифты
```
