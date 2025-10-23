// Import express
const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Simple in-memory array to store books
let books = [
  { id: 1, title: 'expressjs', author: 'yasir' },
  { id: 2, title: 'nodejs', author: 'yasir' }
];

// ROUTES

// ✅ GET /books - Read all books
app.get('/books', (req, res) => {
  res.json(books);
});

// ✅ GET /books/:id - Read a single book by ID
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  res.json(book);
});

// ✅ POST /books - Create a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: 'Title and author are required' });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`📚 Server is running on http://localhost:${PORT}`);
});
