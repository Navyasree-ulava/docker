FROM node:22-alpine

WORKDIR /app

COPY . .

RUN npm install

EXPOSE 5123

CMD ["node", "server.js"]