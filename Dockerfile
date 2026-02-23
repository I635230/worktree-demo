FROM node:20.11.1-alpine3.19

WORKDIR /app

RUN apk add --no-cache openssl

EXPOSE 3000
