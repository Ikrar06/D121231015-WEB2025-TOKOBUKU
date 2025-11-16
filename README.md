# REST API Toko Buku

REST API untuk mengelola koleksi buku dengan Express.js

## Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan server:
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## Endpoint API

### 1. GET /books
Mendapatkan semua buku

```
GET http://localhost:3000/books
```

Response:
```json
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

### 2. GET /books/:id
Mendapatkan buku berdasarkan ID

```
GET http://localhost:3000/books/1
```

Response:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Pemrograman Web Modern",
    "author": "John Doe",
    "year": 2023,
    "isbn": "978-1234567890"
  }
}
```

### 3. POST /books
Membuat buku baru

```
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "Express.js Guide",
  "author": "Alice Wonder",
  "year": 2024,
  "isbn": "978-1231231234"
}
```

Response:
```json
{
  "success": true,
  "message": "Buku berhasil ditambahkan",
  "data": {...}
}
```

### 4. PUT /books/:id
Update buku berdasarkan ID

```
PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "Pemrograman Web - Edisi Revisi",
  "author": "John Doe",
  "year": 2024
}
```

### 5. DELETE /books/:id
Hapus buku berdasarkan ID

```
DELETE http://localhost:3000/books/1
```

Response:
```json
{
  "success": true,
  "message": "Buku berhasil dihapus",
  "data": {...}
}
```
