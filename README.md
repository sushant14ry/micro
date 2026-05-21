# Gateway Service

API Gateway service for a microservices architecture built with TypeScript, Express, and HTTP Proxy Middleware.

---

# Features

- Express-based API Gateway
- Proxy requests to microservices
- TypeScript support
- Environment variable support using dotenv
- Request logging with Morgan
- CORS enabled
- Centralized gateway architecture
- Install dependencies for all services
- Uninstall dependencies for all services

---

# Tech Stack

- Node.js
- TypeScript
- Express
- HTTP Proxy Middleware
- Morgan
- CORS
- Dotenv

---

# Project Structure

```bash
gateway/
│
├── src/
│   ├── app.ts
│   ├── install-all.ts
│   └── uninstall-all.ts
│
├── dist/
├── package.json
├── tsconfig.json
└── README.md
```

---

# Installation

Install gateway dependencies:

```bash
npm install
```

---

# Available Scripts

## Start Development Server

```bash
npm run dev
```

Runs the gateway service using ts-node-dev.

---

## Build Project

```bash
npm run build
```

Compiles TypeScript into JavaScript.

---

## Start Production Server

```bash
npm run start
```

Runs the compiled production build.

---

## Install Dependencies for All Services

```bash
npm run install-all
```

This script installs dependencies for all microservices automatically.

Example:

```ts
auth-service
user-service
product-service
order-service
```

---

## Uninstall Dependencies from All Services

```bash
npm run uninstall-all
```

This script removes:

- node_modules
- package-lock.json

from all services.

---

# Scripts Overview

| Script | Description |
|---|---|
| npm run dev | Run gateway in development mode |
| npm run build | Compile TypeScript |
| npm run start | Run production server |
| npm run install-all | Install dependencies in all services |
| npm run uninstall-all | Remove dependencies from all services |

---

# Dependencies

## Production Dependencies

- express
- cors
- dotenv
- http-proxy-middleware
- mongoose
- morgan
- concurrently

## Development Dependencies

- typescript
- ts-node-dev
- rimraf
- @types/node
- @types/express
- @types/cors
- @types/morgan

---

# Example Environment Variables

Create a `.env` file:

```env
PORT=5000

AUTH_SERVICE=http://localhost:5001
USER_SERVICE=http://localhost:5002
PRODUCT_SERVICE=http://localhost:5003
```

---

# Run Gateway

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm run build
npm run start
```

---

# Example API Gateway Flow

```text
Client Request
      ↓
Gateway Service
      ↓
Microservice
      ↓
Response Back to Client
```

---

# Recommended Microservice Structure

```bash
microservices/
│
├── gateway/
├── auth-service/
├── user-service/
├── product-service/
└── order-service/
```

---

# Notes

- Each microservice should contain its own package.json
- Every service should have its own dev script
- Gateway handles routing and proxying requests
- Mongoose is only needed if gateway connects directly to MongoDB

---

# License

ISC