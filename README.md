<div align="center">

# мята.

### Лендинг семейной стоматологии

Одностраничный сайт клиники с 3D-зубом на WebGL, живым прайсом с калькулятором сметы и плавными анимациями.<br>
Быстрый, адаптивный, без сервера — собирается в статические файлы.

<br>

![React](https://img.shields.io/badge/React_19-20232a?style=for-the-badge&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646cff?style=for-the-badge&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0ae448?style=for-the-badge&logo=greensock&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)

**[О проекте](#о-проекте) · [Скриншоты](#как-выглядит) · [Что внутри](#что-внутри) · [Запуск](#запуск) · [Публикация](#публикация)**

<br>

<img src="docs/screenshots/desktop-hero.jpg" alt="Первый экран: заголовок «Лечим зубы всей семьёй без страха» и объёмный 3D-зуб" width="100%">

</div>

<br>

## О проекте

«Мята» — лендинг для семейной стоматологии в Москве. Задача сайта — за пару минут ответить на главные вопросы пациента: что лечат, сколько стоит, кто врачи, что говорят другие и как записаться.

<table>
  <tr>
    <td width="50%" align="center" valign="middle">
      <b>Первое впечатление</b><br><br>Объёмный зуб отрисован шейдером в реальном времени и поворачивается за курсором. Фон — мягкий мятный «туман», который движется при прокрутке.
    </td>
    <td width="50%" align="center" valign="middle">
      <b>Честные цены</b><br><br>30 услуг в 7 категориях, поиск по прайсу и смета, которая сама считает итог и платёж в рассрочку на 6 или 12 месяцев.
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="middle">
      <b>Доверие</b><br><br>Карточки врачей со стажем, отзывы с Яндекс Карт, ПроДокторов и 2ГИС, ответы на частые вопросы.
    </td>
    <td width="50%" align="center" valign="middle">
      <b>Контакты</b><br><br>Телефон в один клик, маршрут в Яндекс Картах и живой статус «Открыто сейчас · до 21:00» по московскому времени.
    </td>
  </tr>
</table>

<br>

## Как выглядит

### Компьютер

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/screenshots/desktop-about.jpg" alt="О клинике"><br><b>О клинике</b><br><sub>манифест, фото, счётчики</sub></td>
    <td width="50%" align="center"><img src="docs/screenshots/desktop-services.jpg" alt="Услуги"><br><b>Услуги</b><br><sub>раскрывающиеся карточки</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/desktop-prices.jpg" alt="Цены и смета"><br><b>Цены</b><br><sub>поиск, категории, смета</sub></td>
    <td align="center"><img src="docs/screenshots/desktop-doctors.jpg" alt="Врачи"><br><b>Врачи</b><br><sub>иллюстрированные портреты</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/desktop-reviews.jpg" alt="Отзывы"><br><b>Отзывы</b><br><sub>рейтинг и бегущие ленты</sub></td>
    <td align="center"><img src="docs/screenshots/desktop-contacts.jpg" alt="Контакты"><br><b>Контакты</b><br><sub>статус работы и маршрут</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/screenshots/desktop-faq.jpg" alt="Частые вопросы и подвал сайта"><br><b>Вопросы и подвал</b></td>
  </tr>
</table>

### Телефон

> Мобильная версия — не уменьшенная копия: услуги складываются в список, смета превращается в плавающую плашку, врачи листаются свайпом.

<div align="center">
<table>
  <tr>
    <td align="center"><img src="docs/screenshots/mobile-hero.jpg" alt="Мобильная версия: первый экран" width="180"><br><sub><b>Первый экран</b></sub></td>
    <td align="center"><img src="docs/screenshots/mobile-services.jpg" alt="Мобильная версия: услуги" width="180"><br><sub><b>Услуги</b></sub></td>
    <td align="center"><img src="docs/screenshots/mobile-prices.jpg" alt="Мобильная версия: цены" width="180"><br><sub><b>Цены</b></sub></td>
    <td align="center"><img src="docs/screenshots/mobile-doctors.jpg" alt="Мобильная версия: врачи" width="180"><br><sub><b>Врачи</b></sub></td>
    <td align="center"><img src="docs/screenshots/mobile-contacts.jpg" alt="Мобильная версия: контакты" width="180"><br><sub><b>Контакты</b></sub></td>
  </tr>
</table>
</div>

<br>

## Что внутри

<table>
  <tr>
    <td width="50%" align="center" valign="middle">
      <b>Скорость</b><br><br>~150 КБ JS и ~17 КБ CSS в gzip. Шейдер встаёт на паузу вне экрана и в фоновой вкладке, сам снижает разрешение на слабых устройствах. Фото грузятся лениво, знак ₽ подгружается отдельным файлом на 0,6 КБ.
    </td>
    <td width="50%" align="center" valign="middle">
      <b>Плавность</b><br><br>Анимируются только <code>transform</code> и <code>opacity</code>. На тач-устройствах — нативная прокрутка без JS-эффектов, параллакс сделан на CSS.
    </td>
  </tr>
  <tr>
    <td align="center" valign="middle">
      <b>Доступность</b><br><br>Учитывается системная настройка «Уменьшить движение»: анимации, параллакс и плавная прокрутка отключаются. Подписи для экранных дикторов, видимый фокус для навигации с клавиатуры.
    </td>
    <td align="center" valign="middle">
      <b>Надёжность</b><br><br>Если WebGL недоступен, сайт работает без 3D-зуба. Строгий TypeScript, ESLint без ошибок.
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center" valign="middle">
      <b>SEO</b><br><br>Описание и превью для мессенджеров, разметка Schema.org (<code>Dentist</code>, <code>FAQPage</code>) для карточки в поиске, favicon, <code>robots.txt</code>.
    </td>
  </tr>
</table>

**Стек:** React 19 · TypeScript · Vite 8 · GSAP + ScrollTrigger · Lenis · WebGL 1 (SDF-шейдер без three.js) · CSS Modules

<br>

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
| `npm test` | Тесты Vitest |

<br>

## Публикация

Сайт полностью статический: после `npm run build` содержимое папки `dist/` можно выложить на любой хостинг — Netlify, Vercel, GitHub Pages, Яндекс Object Storage или обычный nginx.

На хостинге стоит включить HTTPS и заголовки безопасности: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` и `frame-ancestors 'none'`.

> [!IMPORTANT]
> Телефон, адрес, врачи и отзывы сейчас демонстрационные. Перед запуском замените их на настоящие: эти же данные уходят в разметку для поисковиков.

<br>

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
