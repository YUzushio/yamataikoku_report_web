# ===== ビルドステージ =====
FROM node:20-alpine AS build
WORKDIR /app
COPY . .
RUN npm install && npm run build

# ===== 静的配信ステージ =====
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# nginxのデフォルト設定でindex.htmlが表示される
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"] 