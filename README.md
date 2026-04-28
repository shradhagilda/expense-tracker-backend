# Expense Tracker Backend

A REST API for tracking income and expenses, built with Node.js, Express, and SQLite. Containerized with Docker.

## Tech Stack

- Node.js + Express
- SQLite (via Sequelize)
- Docker

## Run with Docker

```bash
docker run -d -p 5000:5000 \
  -e JWT_SECRET=your_secret \
  shradha1804/expense-tracker
```

## Run Locally

```bash
npm install
echo "JWT_SECRET=your_secret" > .env
node server.js
```

## API Endpoints

### Auth
| Method | Endpoint | Body |
|--------|----------|------|
| POST | `/api/auth/register` | `{"username","email","password"}` |
| POST | `/api/auth/login` | `{"email","password"}` → returns token |

### Expenses
> All require `Authorization: Bearer <token>` header

| Method | Endpoint | Body |
|--------|----------|------|
| GET | `/api/expenses` | — |
| POST | `/api/expenses` | `{"type":"Food\|Rent\|Transport\|Entertainment\|Others","amount"}` |
| DELETE | `/api/expenses/:id` | — |

### Income
| Method | Endpoint | Body |
|--------|----------|------|
| GET | `/api/income` | — |
| POST | `/api/income` | `{"amount"}` |
| PUT | `/api/income` | `{"amount"}` |

## Docker Hub

```
docker pull shradha1804/expense-tracker
```
