# BookLab 📚

A lightweight **RESTful API** for managing books, built with **Express.js** and **MongoDB (Mongoose)**.

## What it does

BookLab provides CRUD endpoints for a book collection:

| Method | Endpoint             | Description           |
|--------|----------------------|-----------------------|
| POST   | `/api/books`         | Add a new book        |
| GET    | `/api/books`         | Get all books         |
| GET    | `/api/books/:id`     | Get a single book     |
| PUT    | `/api/books/:id`     | Update a book         |
| DELETE | `/api/books/:id`     | Delete a book         |

Each book has a **title**, **author**, **price**, and auto-generated `createdAt`/`updatedAt` timestamps.

## Quick start

```bash
# 1. Clone and enter the directory
git clone https://github.com/nezan-maker/BookLab.git
cd BookLab

# 2. Install dependencies
npm install

# 3. Create a .env file with your MongoDB connection string
echo "MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/booklab" > .env
echo "PORT=3000" >> .env

# 4. Start the server
npm start
```

The server listens on `http://localhost:3000`.

## Environment variables

| Variable    | Description                    | Default |
|-------------|--------------------------------|---------|
| `MONGO_URI` | MongoDB connection string      | —       |
| `PORT`      | Server port                    | `3000`  |

## Example requests

```bash
# Add a book
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code","author":"Robert C. Martin","price":45}'

# Get all books
curl http://localhost:3000/api/books

# Get a single book (replace <id> with an actual MongoDB ObjectId)
curl http://localhost:3000/api/books/<id>

# Update a book
curl -X PUT http://localhost:3000/api/books/<id> \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code","author":"Robert C. Martin","price":50}'

# Delete a book
curl -X DELETE http://localhost:3000/api/books/<id>
```

## Testing

```bash
npm test
```

Tests use **Jest** + **Supertest** with an in-memory MongoDB instance (`mongodb-memory-server`) — no external database required.

## Project structure

```
BookLab/
├── src/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── bookControllers.js   # Request handlers
│   ├── models/
│   │   └── Book.js              # Mongoose schema
│   ├── routes/
│   │   └── bookRoutes.js        # Route definitions
│   └── server.js                # App entry point
├── tests/
│   └── book.test.js             # Integration tests
├── .env                         # Environment variables (not tracked)
├── .gitignore
├── package.json
└── README.md
```

## Tech stack

- **Node.js** — runtime
- **Express 5** — HTTP framework
- **Mongoose 9** — MongoDB ODM
- **Jest** + **Supertest** — integration testing
- **mongodb-memory-server** — isolated test database
