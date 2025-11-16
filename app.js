const express = require('express');
const app = express();
const port = 3000;

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const bookRoutes = require('./routes/bookRoutes');

app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/images', express.static('images'));

app.get('/', (req, res) => {
  res.json({
    message: 'Selamat datang di REST API Toko Buku',
    version: '1.0.0',
    endpoints: {
      books: '/books',
      images: '/images'
    }
  });
});

app.use('/books', bookRoutes);

app.get('/error', (req, res, next) => {
  next(new Error('Ini adalah error test!'));
});

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`========================================`);
  console.log(`REST API Toko Buku sedang berjalan`);
  console.log(`Server listening on port ${port}`);
  console.log(`URL: http://localhost:${port}`);
  console.log(`========================================`);
});

module.exports = app;
