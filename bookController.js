const Book = require('../models/Book');

// GET /books
exports.getAll = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json({ success: true, data: books });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /books/:id
exports.getById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.json({ success: true, data: book });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// POST /books
exports.create = async (req, res) => {
  try {
    const { title, author, genre, price, description, publisherYear } = req.body;
    const book = new Book({ title, author, genre, price, description, publisherYear });
    await book.save();
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message || 'Bad request' });
  }
};

// PUT /books/:id
exports.update = async (req, res) => {
  try {
    const updateData = req.body;
    const book = await Book.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message || 'Bad request' });
  }
};

// DELETE /books/:id
exports.remove = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.json({ success: true, message: 'Book removed' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
