# syntax=docker/dockerfile:1

# ---- Этап сборки: ставим зависимости и собираем прод-бандл ----
FROM oven/bun:1 AS build
WORKDIR /app

# Сначала манифесты — слой с зависимостями кэшируется, пока они не меняются
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Затем исходники и прод-сборка (tsc -b && vite build -> dist/)
COPY . .
RUN bun run build

# ---- Этап рантайма: отдаём статику через nginx ----
FROM nginx:1.27-alpine

# Конфиг nginx: SPA-fallback на index.html, кэш статики, gzip
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
