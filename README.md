# Books API

A simple REST API for managing books, built with Express 5. Data is kept in memory.

## Run

```
npm install
copy .env.example .env
npm run dev
```

Server: http://localhost:3000

## Endpoints

| Method | Endpoint | Body | Success |
|---|---|---|---|
| GET | /books | - | 200 |
| GET | /books/:id | - | 200 |
| POST | /books | { title, author } | 201 |
| PUT | /books/:id | { title, author } | 200 |
| PATCH | /books/:id | { title? , author? } | 200 |
| DELETE | /books/:id | - | 204 |

Errors: `{ "message": "..." }` with status 400 or 404.