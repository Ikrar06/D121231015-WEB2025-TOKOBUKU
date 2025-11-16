const express = require('express');
const router = express.Router();
const validateBook = require('../middleware/validateBook');

let books = [
  {
    id: 1,
    title: 'Pemrograman Web Modern',
    author: 'John Doe',
    year: 2023,
    isbn: '978-1234567890'
  },
  {
    id: 2,
    title: 'JavaScript untuk Pemula',
    author: 'Jane Smith',
    year: 2022,
    isbn: '978-0987654321'
  },
  {
    id: 3,
    title: 'Node.js dan Express',
    author: 'Bob Johnson',
    year: 2024,
    isbn: '978-1122334455'
  }
];

let nextId = 4;

router.get('/', (req, res) => {
  res.json({
    success: true,
    count: books.length,
    data: books
  });
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Buku dengan ID ${id} tidak ditemukan`
    });
  }

  res.json({
    success: true,
    data: book
  });
});

router.post('/', validateBook, (req, res) => {
  const { title, author, year, isbn } = req.body;

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
    year: year || new Date().getFullYear(),
    isbn: isbn || null
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Buku berhasil ditambahkan',
    data: newBook
  });
});

router.put('/:id', validateBook, (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Buku dengan ID ${id} tidak ditemukan`
    });
  }

  const { title, author, year, isbn } = req.body;

  books[bookIndex] = {
    id: id,
    title: title.trim(),
    author: author.trim(),
    year: year || books[bookIndex].year,
    isbn: isbn || books[bookIndex].isbn
  };

  res.json({
    success: true,
    message: 'Buku berhasil diupdate',
    data: books[bookIndex]
  });
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Buku dengan ID ${id} tidak ditemukan`
    });
  }

  const deletedBook = books[bookIndex];
  books.splice(bookIndex, 1);

  res.json({
    success: true,
    message: 'Buku berhasil dihapus',
    data: deletedBook
  });
});

module.exports = router;
