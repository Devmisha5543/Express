# Express Student API
project built with Node.js and Express.

## Setup

```bash
npm install
node server.js
```

Server runs at `http://localhost:3000`.

## Endpoints

- `GET /` — Returns author name
- `GET /api/bootcamp` — Returns bootcamp name and lesson topic as JSON
- `GET /api/students` — Returns the list of students
- `POST /api/students` — Adds a student (`{ "name": "Meron" }`); returns `400` if `name` is missing# Express
