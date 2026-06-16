const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");
const app = require("../src/app");
const Book = require("../src/models/Book");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Book.deleteMany({});
});

describe("POST /api/books", () => {
  it("should create a new book", async () => {
    const res = await request(app)
      .post("/api/books")
      .send({ title: "Clean Code", author: "Robert C. Martin", price: 45 })
      .expect("Content-Type", /json/)
      .expect(201);

    expect(res.body).toEqual({ success: "Book successfully added" });
  });

  it("should return 500 when required fields are missing", async () => {
    const res = await request(app)
      .post("/api/books")
      .send({ title: "Incomplete book" })
      .expect(500);

    expect(res.body).toEqual({ error: "Internal server error" });
  });
});

describe("GET /api/books", () => {
  it("should return an empty list when no books exist", async () => {
    const res = await request(app)
      .get("/api/books")
      .expect("Content-Type", /json/)
      .expect(404);

    expect(res.body).toEqual({ error: "No books found" });
  });

  it("should return all books", async () => {
    await Book.create([
      { title: "Book A", author: "Author A", price: 10 },
      { title: "Book B", author: "Author B", price: 20 },
    ]);

    const res = await request(app)
      .get("/api/books")
      .expect("Content-Type", /json/)
      .expect(200);

    expect(res.body).toHaveLength(2);
    expect(res.body[0]).toHaveProperty("title", "Book A");
    expect(res.body[1]).toHaveProperty("title", "Book B");
  });
});

describe("GET /api/books/:id", () => {
  it("should return a book by id", async () => {
    const book = await Book.create({
      title: "Test Book",
      author: "Test Author",
      price: 15,
    });

    const res = await request(app)
      .get(`/api/books/${book._id}`)
      .expect("Content-Type", /json/)
      .expect(200);

    expect(res.body).toHaveProperty("title", "Test Book");
    expect(res.body).toHaveProperty("author", "Test Author");
    expect(res.body).toHaveProperty("price", 15);
  });

  it("should return 404 for a non-existent id", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .get(`/api/books/${fakeId}`)
      .expect(404);

    expect(res.body).toEqual({ error: "Specific book not found" });
  });
});

describe("PUT /api/books/:id", () => {
  it("should update a book", async () => {
    const book = await Book.create({
      title: "Original Title",
      author: "Original Author",
      price: 10,
    });

    const res = await request(app)
      .put(`/api/books/${book._id}`)
      .send({ title: "Updated Title", author: "Updated Author", price: 25 })
      .expect("Content-Type", /json/)
      .expect(200);

    expect(res.body).toEqual({ success: "Book update successful" });

    const updated = await Book.findById(book._id);
    expect(updated.title).toBe("Updated Title");
    expect(updated.price).toBe(25);
  });

  it("should return 404 when updating a non-existent book", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .put(`/api/books/${fakeId}`)
      .send({ title: "Nope", author: "Nobody", price: 0 })
      .expect(404);

    expect(res.body).toEqual({ error: "Book not found" });
  });
});

describe("DELETE /api/books/:id", () => {
  it("should delete a book", async () => {
    const book = await Book.create({
      title: "To Delete",
      author: "Delete Author",
      price: 5,
    });

    const res = await request(app)
      .delete(`/api/books/${book._id}`)
      .expect("Content-Type", /json/)
      .expect(200);

    expect(res.body).toEqual({ success: "Book deletion successful" });

    const deleted = await Book.findById(book._id);
    expect(deleted).toBeNull();
  });

  it("should return 404 when deleting a non-existent book", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .delete(`/api/books/${fakeId}`)
      .expect(404);

    expect(res.body).toEqual({ error: "Specific book not found" });
  });
});
