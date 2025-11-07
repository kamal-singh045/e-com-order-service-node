FROM node:18-alpine

WORKDIR /app

COPY package.json ./
COPY yarn.lock ./

RUN yarn install

COPY . .

# generate prisma client
RUN npx prisma generate

# expose the port for express and grpc
EXPOSE 3000 50051

CMD [ "yarn", "start" ]
