# xanderportal

Web interface for a small workshop. Workers record what they finished today. An administrator reviews that output, calculates pay, and keeps the list of workers and products.

The browser talks to a separate API. This repository is only the frontend. The API is [polustruev_server](https://github.com/Sanarix/polustruev_server).

## What you can do

Sign-in uses an httpOnly session cookie. The app asks `GET /session` on load and restores the user from it.

A signed-in worker sees today's entries, can add a finished item, and can edit an entry that has not been included in payroll yet. The settings page changes that worker's own password.

An administrator sees output for today, yesterday, the last week, and the last month. The payments page calculates salaries from unfinished work and records payouts. The report page shows production totals, payouts, and a breakdown by product. Settings manages workers and the product list.

## Stack

React 19, TypeScript, Redux Toolkit, React Router, and Material UI. The bundle is built with Webpack.

## Run it locally

You need Node.js and npm, and a running copy of the API.

```bash
npm install
cp .env.example .env
```

On Windows, copy the file instead of using `cp`:

```powershell
copy .env.example .env
```

Open `.env` and set `API_PROXY_TARGET` to the API origin, for example `http://localhost:4000`. Leave `APP_SERVER_URL=/api`. The dev server proxies that path to the API and rewrites the session cookie so the browser keeps it on localhost.

```bash
npm run dev
```

Webpack serves the app at [http://localhost:8080](http://localhost:8080). BrowserSync also proxies it at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with the API proxy |
| `npm run build` | Production build into `dist` |
| `npm test` | Jest tests |
| `npm run lint:ts` | TypeScript lint |
| `npm run lint:styles` | CSS lint |

## Environment

| Variable | Role |
| --- | --- |
| `APP_SERVER_URL` | Path the browser calls. Locally and in production this is `/api`. |
| `API_PROXY_TARGET` | API origin used only by the dev server proxy. |

A production build uses `/api` even when `.env.production` is absent. On Vercel, `vercel.json` rewrites `/api` to the deployed API, so the browser stays on one origin and the session cookie is sent.

Do not commit `.env`. `.env.example` is the template.

## Tests

```bash
npm test
```

---

# xanderportal

Веб-интерфейс небольшой мастерской. Рабочий отмечает, что он сделал сегодня. Администратор смотрит эту выработку, считает оплату и ведёт списки рабочих и изделий.

Браузер ходит в отдельный API. В этом репозитории только фронтенд. API лежит в [polustruev_server](https://github.com/Sanarix/polustruev_server).

## Что умеет приложение

Вход идёт через httpOnly-cookie сессии. При загрузке приложение вызывает `GET /session` и восстанавливает пользователя из ответа.

Вошедший рабочий видит сегодняшние записи, может добавить изделие и поправить запись, которую ещё не включили в расчёт зарплаты. В настройках он меняет свой пароль.

Администратор видит выработку за сегодня, вчера, последнюю неделю и последний месяц. На странице выплат зарплата считается по ещё не посчитанной работе и записываются выплаты. Отчёт показывает объём производства, выплаты и разбивку по изделиям. В настройках правятся рабочие и список изделий.

## Стек

React 19, TypeScript, Redux Toolkit, React Router и Material UI. Сборку делает Webpack.

## Локальный запуск

Нужны Node.js, npm и запущенный API.

```bash
npm install
copy .env.example .env
```

В `.env` укажите в `API_PROXY_TARGET` адрес API, например `http://localhost:4000`. `APP_SERVER_URL` оставьте равным `/api`. Dev-сервер проксирует этот путь на API и переписывает cookie сессии, чтобы браузер сохранил её на localhost.

```bash
npm run dev
```

Webpack отдаёт приложение на [http://localhost:8080](http://localhost:8080). BrowserSync проксирует его на [http://localhost:3000](http://localhost:3000).

## Скрипты

| Команда | Что делает |
| --- | --- |
| `npm run dev` | Dev-сервер с прокси к API |
| `npm run build` | Production-сборка в `dist` |
| `npm test` | Тесты Jest |
| `npm run lint:ts` | Проверка TypeScript |
| `npm run lint:styles` | Проверка CSS |

## Окружение

| Переменная | Зачем |
| --- | --- |
| `APP_SERVER_URL` | Путь, по которому ходит браузер. Локально и в production это `/api`. |
| `API_PROXY_TARGET` | Адрес API. Его использует только прокси dev-сервера. |

Production-сборка использует `/api`, даже если файла `.env.production` нет. На Vercel `vercel.json` переписывает `/api` на развёрнутый API, поэтому браузер остаётся на одном домене и cookie сессии уходит вместе с запросом.

Файл `.env` в git не коммитьте. Образец лежит в `.env.example`.

## Тесты

```bash
npm test
```
