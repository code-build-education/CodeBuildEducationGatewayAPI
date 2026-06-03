## Code Build Education Gateway API

## Create init project

```
    yarn init -y
```

## Create tsconfig.json

```
    yarn tsc --init
```

## Install

```
    yarn install
```

## Build

```
    yarn build
```

## Dev

```
    yarn dev
```

## Run

```
    yarn start
```

## Prisma

```
    npx prisma init --datasource-provider mongodb
```

## Prisma Client

```
    npx prisma generate
```

## EsLint

```
    npx eslint --init
```

## Jest

```
    npx jest --init
```

## Dependencies

```
    yarn add express
    yarn add @prisma/client
    yarn add dotenv
    yarn add joi
    yarn add cors
    yarn add supertest
    yarn add jsonwebtoken
```

## Dependecies Dev

```
    yarn add @types/express -D
    yarn add @types/cors -D
    yarn add @types/node -D
    yarn add @types/jest -D
    yarn add @types/supertest -D
    yarn add prisma -D
    yarn add ts-node -D
    yarn add typescript -D
    yarn add ts-node-dev -D
    yarn add ts-standard -D
    yarn add eslint -D
    yarn add jest -D
    yarn add ts-jest -D
    yarn add @types/jsonwebtoken -D
```

## Create docker image

```
    docker build -t code-build-education-gateway-api .
```

## Run docker image

```
    docker run -p 5003:5003 code-build-education-gateway-api
```

# Remove docker image

```
    docker rmi 
```

## Tag docker image

```
    docker tag code-build-education-gateway-api:latest thenowrock/code-build-education:gateway-api-latest
```

## Push docker image

```
    docker push thenowrock/code-build-education:gateway-api-latest
```



