FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL
ENV NODE_OPTIONS=--max-old-space-size=1536
RUN npm run build

# Apenas os arquivos estáticos; servidos pelo Caddy
FROM alpine:3.20
COPY --from=build /app/dist /dist
