const Book = require("../models/Book");

const addBook = async (req, res) => {
  try {
    const { title, author, price } = req.body;
    const newBook = new Book({ title, author, price });
    await newBook.save();
    return res.status(201).json({ success: "Book successfully added" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getAllBooks = async (_, res) => {
  try {
    const books = await Book.find();
    if (!books || books.length === 0) {
      return res.status(404).json({ error: "No books found" });
    }
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getBook = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ error: "Specific book not found" });
    }
    return res.status(200).json(book);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ error: "Specific book not found" });
    }
    return res.status(200).json({ success: "Book deletion successful" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

const updateBook = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, author, price } = req.body;
    const requestPayload = { title, author, price };
    const updatedBook = await Book.findByIdAndUpdate(id, requestPayload, {
      new: true,
      overwrite: true,
      runValidators: true,
    });

    if (!updatedBook) {
      return res.status(404).json({ error: "Book not found" });
    }
    return res.status(200).json({ success: "Book update successful" });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  addBook,
  getAllBooks,
  getBook,
  deleteBook,
  updateBook,
};
