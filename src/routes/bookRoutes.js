const express = require("express");
const {
  addBook,
  getAllBooks,
  getBook,
  deleteBook,
  updateBook,
} = require("../controllers/bookControllers");
const router = express.Router();

router.post("/api/books", addBook);
router.get("/api/books", getAllBooks);
router.get("/api/books/:id", getBook);
router.delete("/api/books/:id", deleteBook);
router.put("/api/books/:id", updateBook);

module.exports = router;
