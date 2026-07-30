FROM node:24-alpine

WORKDIR /app

RUN apk add --no-cache openssl

COPY package.json package-lock.json* ./
RUN npm install

COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src

RUN npm run db:generate
RUN npm run build

RUN rm -rf src tsconfig.json

EXPOSE 3010

CMD ["node", "dist/app.js"]
