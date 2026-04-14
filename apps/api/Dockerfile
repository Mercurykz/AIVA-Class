FROM node:20-alpine

WORKDIR /app

COPY package*.json tsconfig*.json ./
RUN npm ci
RUN npm install -g @nestjs/cli
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "start:prod"]

