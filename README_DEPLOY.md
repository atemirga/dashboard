# КазМатериалы — Финансовый дашборд

Полный финансовый дашборд в стиле PowerBI: ОПиУ, ДДС, Баланс, Cash Flow, ФОТ.

## Быстрый старт (dev)

```bash
# 1. Распаковать
tar -xzf dashboard-project.tar.gz
cd dashboard-project

# 2. Установить зависимости (если node_modules нет)
npm install

# 3. Запустить в dev-режиме
npm run dev

# Откроется на http://localhost:3000
```

## Деплой на сервер (production)

### Вариант 1: Статический билд (рекомендуется)

```bash
# Собрать
npm run build

# Результат в папке dist/
# Закинуть на любой веб-сервер: Nginx, Apache, Caddy, Vercel, Netlify
```

**Nginx конфиг:**
```nginx
server {
    listen 80;
    server_name dashboard.your-domain.kz;
    root /var/www/dashboard/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Вариант 2: Запуск через PM2

```bash
# Собрать
npm run build

# Установить serve
npm install -g serve

# Запустить через PM2
pm2 start "serve -s dist -l 3000" --name dashboard

# Или без PM2:
serve -s dist -l 3000
```

### Вариант 3: Docker

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t dashboard .
docker run -d -p 80:80 dashboard
```

## Технологии

- **React 19** + **Vite 6** — сборка
- **Recharts** — графики (Line, Bar, Area, Pie, Composed, Radar)
- Без внешних CSS-фреймворков — чистый inline стили

## Структура

```
dashboard-project/
├── index.html          # HTML entry
├── vite.config.js      # Vite конфиг
├── package.json
└── src/
    ├── main.jsx        # React entry
    └── App.jsx         # Весь дашборд (6 страниц)
```

## Разделы

1. 📊 **Обзор** — KPI карточки, выручка/прибыль, расходы, сегменты, регионы
2. 📋 **ОПиУ** — полная форма P&L, маржинальность, факт/бюджет
3. 💸 **ДДС** — прямой метод, 3 раздела, остаток ДС
4. 🏦 **Баланс** — активы/пассивы, коэффициенты, Working Capital
5. 💹 **Cash Flow** — FCF, Runway, CCC
6. 👥 **ФОТ** — штатная численность, по отделам, оклад + бонус
