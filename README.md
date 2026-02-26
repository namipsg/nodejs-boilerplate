# Node.js Express Boilerplate — Production-Ready REST API Starter with MongoDB, JWT Auth & Docker

[![CI](https://github.com/namipsg/nodejs-boilerplate/actions/workflows/ci.yml/badge.svg)](https://github.com/namipsg/nodejs-boilerplate/actions/workflows/ci.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](http://makeapullrequest.com)
[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)](https://nodejs.org)
[![Express](https://img.shields.io/badge/express-v5-blue.svg)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**The fastest way to start building a secure, scalable Node.js REST API.** Skip weeks of boilerplate setup — get authentication, validation, testing, Docker, CI/CD, and API documentation out of the box.

Built on the foundation of [hagopj13/node-express-boilerplate](https://github.com/hagopj13/node-express-boilerplate), fully modernized with **ES Modules**, **Express 5**, and **Node.js 20+** best practices.

---

## ⚡ Why This Boilerplate?

Most Node.js boilerplates are either too minimal or too opinionated. This one gives you **everything you need** to ship production APIs — without locking you into a framework:

- 🔐 **JWT authentication & role-based authorization** — Register, login, refresh tokens, password reset, email verification
- ✅ **113 passing tests** — Full unit + integration test coverage with Jest 29
- 🐳 **Docker-ready** — Multi-stage builds, non-root user, MongoDB 7, health checks
- 📖 **Auto-generated API docs** — Swagger UI available at `/v1/docs`
- 🛡️ **Security hardened** — Helmet, CORS, rate limiting, NoSQL injection protection
- 🧩 **Clean architecture** — Controller → Service → Model pattern with Joi validation
- 🚀 **Zero-config dev experience** — Native `--watch` and `--env-file`, no extra tooling

## 🆕 Modernized for 2025

This project takes the battle-tested architecture of [node-express-boilerplate](https://github.com/hagopj13/node-express-boilerplate) and brings every dependency, pattern, and tool up to current standards:

| | Before | Now |
|---|--------|-----|
| **Module System** | CommonJS (`require`) | ES Modules (`import`/`export`) |
| **Express** | v4.17 | **v5.1** |
| **Mongoose** | v5.7 | **v8.12** |
| **Node.js** | ≥12 | **≥20** |
| **Test Runner** | Jest 26 | **Jest 29** with ESM support |
| **Linter** | ESLint 7 + `.eslintrc.json` | **ESLint 9** flat config |
| **CI/CD** | Travis CI | **GitHub Actions** |
| **Docker** | Node 12, Mongo 4.2 | **Node 22 Alpine, Mongo 7** |
| **Date Library** | moment.js (300KB) | **dayjs** (2KB) |
| **Dev Server** | nodemon | **Native `--watch`** |
| **Env Variables** | dotenv + cross-env | **Native `--env-file`** |
| **Process Manager** | PM2 | **Container orchestrator** |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v20 or higher
- [MongoDB](https://www.mongodb.com) (local, Docker, or [Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

```bash
git clone --depth 1 https://github.com/namipsg/nodejs-boilerplate.git
cd nodejs-boilerplate
npm install
cp .env.example .env
```

### Run in Development

```bash
npm run dev
```

Your API is live at `http://localhost:3000` with hot reload and Swagger docs at `/v1/docs`.

### Run with Docker

```bash
# Development (with hot reload)
docker compose -f docker-compose.yml -f docker-compose.dev.yml up

# Production
docker compose -f docker-compose.yml -f docker-compose.prod.yml up
```

---

## 📦 Built-in Features

### Authentication & Security

- **JWT-based authentication** — Access tokens + refresh tokens with configurable expiration
- **Role-based access control (RBAC)** — Define permissions per role in `src/config/roles.js`
- **Password reset & email verification** — Full flow with token-based validation
- **Security headers** — [Helmet](https://helmetjs.github.io) with sensible defaults
- **Rate limiting** — Protect auth endpoints from brute-force attacks
- **NoSQL injection protection** — Request sanitization with [express-mongo-sanitize](https://github.com/fiznool/express-mongo-sanitize)
- **CORS** — Pre-configured cross-origin resource sharing

### API Development

- **Request validation** — Schema-based validation with [Joi](https://joi.dev/)
- **Centralized error handling** — Consistent error responses with `ApiError` class
- **Pagination** — Built-in `paginate` Mongoose plugin with sorting and filtering
- **API documentation** — Auto-generated Swagger/OpenAPI docs from route comments
- **Health check endpoint** — `GET /health` for container orchestration and uptime monitoring

### Developer Experience

- **ES Modules** — Modern `import`/`export` syntax throughout the codebase
- **Hot reload** — Node.js native `--watch` flag (no extra dependencies)
- **Native env loading** — `--env-file` flag (no dotenv needed)
- **Git hooks** — Automatic linting on commit with [Husky](https://github.com/typicode/husky) + [lint-staged](https://github.com/okonet/lint-staged)
- **Code formatting** — [ESLint](https://eslint.org/) v9 + [Prettier](https://prettier.io/)
- **EditorConfig** — Consistent editor settings across IDEs

### Testing & CI/CD

- **113 passing tests** — Comprehensive unit + integration test suite
- **Jest 29** — Modern test runner with native ESM support
- **GitHub Actions** — Automated lint + test pipeline on every push and PR
- **Test coverage** — HTML, lcov, and text reporters included

### Infrastructure

- **Multi-stage Docker build** — Optimized production images with Node 22 Alpine
- **Non-root container** — Security-hardened Docker setup
- **MongoDB 7** — Latest stable database with named volumes
- **Docker Compose** — Separate dev, prod, and test configurations
- **Health checks** — Docker-level health monitoring via `/health` endpoint

---

## 📁 Project Structure

```
src/
├── config/         # Environment config, logger, passport, roles
├── controllers/    # Route controllers (thin — delegate to services)
├── docs/           # Swagger/OpenAPI definition
├── middlewares/     # Auth, validation, error handling, rate limiting
├── models/         # Mongoose models and plugins (toJSON, paginate)
├── routes/         # API route definitions with Swagger annotations
├── services/       # Business logic layer
├── utils/          # Utility functions (ApiError, catchAsync, pick)
├── validations/    # Joi validation schemas
├── app.js          # Express app configuration
└── index.js        # Entry point — DB connection and server startup
```

---

## 🔌 API Endpoints

### Auth Routes

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/v1/auth/register` | Register a new user | No |
| `POST` | `/v1/auth/login` | Login with email & password | No |
| `POST` | `/v1/auth/refresh-tokens` | Refresh expired access token | No |
| `POST` | `/v1/auth/forgot-password` | Send password reset email | No |
| `POST` | `/v1/auth/reset-password` | Reset password with token | No |
| `POST` | `/v1/auth/send-verification-email` | Send email verification | Yes |
| `POST` | `/v1/auth/verify-email` | Verify email with token | No |

### User Routes

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/v1/users` | Create a user | Admin |
| `GET` | `/v1/users` | List all users (paginated) | Admin |
| `GET` | `/v1/users/:userId` | Get user by ID | Authenticated |
| `PATCH` | `/v1/users/:userId` | Update user | Owner/Admin |
| `DELETE` | `/v1/users/:userId` | Delete user | Owner/Admin |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Server status, uptime, timestamp |

---

## 🛠️ Usage Guide

### Error Handling

Throw `ApiError` from anywhere — the centralized error handler catches it:

```javascript
import httpStatus from 'http-status';
import ApiError from '../utils/ApiError.js';

const getUser = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }
  return user;
};
```

Error response format:

```json
{
  "code": 404,
  "message": "User not found"
}
```

### Request Validation

Define schemas with Joi and apply via the `validate` middleware:

```javascript
import express from 'express';
import validate from '../../middlewares/validate.js';
import * as userValidation from '../../validations/user.validation.js';
import userController from '../../controllers/user.controller.js';

const router = express.Router();

router.post('/users', validate(userValidation.createUser), userController.createUser);
```

### Authentication

Protect any route with the `auth` middleware:

```javascript
// Require authentication only
router.get('/profile', auth(), userController.getProfile);

// Require authentication + specific permission
router.post('/users', auth('manageUsers'), userController.createUser);
```

### Pagination

Use the built-in `paginate` plugin on any Mongoose model:

```javascript
const result = await User.paginate(
  { role: 'user' },
  { sortBy: 'name:asc', limit: 10, page: 1 }
);
// → { results: [...], page: 1, limit: 10, totalPages: 5, totalResults: 48 }
```

### Logging

Structured logging with Winston:

```javascript
import logger from './config/logger.js';

logger.info('Server started on port 3000');
logger.error('Database connection failed', { error: err.message });
```

---

## ⚙️ Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm start` | Start production server |
| `npm test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run coverage` | Generate test coverage report |
| `npm run lint` | Check code with ESLint |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run prettier` | Check code formatting |
| `npm run prettier:fix` | Auto-fix formatting |

---

## 🙏 Acknowledgments

This project is built on top of [node-express-boilerplate](https://github.com/hagopj13/node-express-boilerplate) by [Hagop Jamkojian](https://github.com/hagopj13). The original project established an excellent architectural foundation — clean separation of concerns, comprehensive testing, and thoughtful design patterns — that made this modernization possible.

Additional inspirations:
- [danielfsousa/express-rest-es2017-boilerplate](https://github.com/danielfsousa/express-rest-es2017-boilerplate)
- [madhums/node-express-mongoose](https://github.com/madhums/node-express-mongoose)
- [kunalkapadia/express-mongoose-es6-rest-api](https://github.com/kunalkapadia/express-mongoose-es6-rest-api)

## 📄 License

[MIT](LICENSE) — Use it for anything. Attribution appreciated but not required.
