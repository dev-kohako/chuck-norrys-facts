# Use uma imagem oficial do Node.js como base

FROM node:22

WORKDIR /src/app

COPY package*.json ./

RUN bun install

COPY . .

EXPOSE 4000

ENV NODE_ENV=production

CMD node index.js