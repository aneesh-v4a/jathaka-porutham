FROM node:18-alpine

WORKDIR /usr/src/app

COPY compatibility-data.json ./
COPY index.js ./

CMD ["node", "index.js"]
