const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk mem-parsing request body berformat JSON
app.use(express.json());

// Database buku sederhana (dalam memori) dengan beberapa data contoh
let books = [
  {
    id: 1,
    title: 'Bumi Manusia',
    author: 'Pramoedya Ananta Toer',
    isbn: '978-979-97312-3-5',
    published_year: 1980,
    genre: 'Fiksi Sejarah',
    status: 'available'
  },
  {
    id: 2,
    title: 'Laskar Pelangi',
    author: 'Andrea Hirata',
    isbn: '978-979-3062-79-1',
    published_year: 2005,
    genre: 'Drama',
    status: 'available'
  },
  {
    id: 3,
    title: 'Ronggeng Dukuh Paruk',
    author: 'Ahmad Tohari',
    isbn: '978-979-22-3896-9',
    published_year: 1982,
    genre: 'Sastra',
    status: 'borrowed'
  }
];

// Halaman utama untuk mempermudah akses
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Library Management API</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          color: #333;
          height: 100vh;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .container {
          background-color: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          text-align: center;
          max-width: 500px;
          width: 90%;
        }
        h1 {
          color: #2c3e50;
          margin-bottom: 10px;
          font-size: 28px;
        }
        p {
          color: #7f8c8d;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .btn {
          display: inline-block;
          padding: 12px 30px;
          font-size: 16px;
          font-weight: 600;
          color: white;
          background-color: #3498db;
          text-decoration: none;
          border-radius: 30px;
          transition: background-color 0.3s ease, transform 0.2s ease;
          box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
        }
        .btn:hover {
          background-color: #2980b9;
          transform: translateY(-2px);
        }
        .footer {
          margin-top: 30px;
          font-size: 12px;
          color: #bdc3c7;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>📚 Library Management API</h1>
        <p>REST API sederhana untuk manajemen buku perpustakaan telah berhasil dijalankan secara lokal di port <strong>${PORT}</strong>.</p>
        <a href="/api-docs" class="btn">Buka Dokumentasi Swagger UI</a>
        <div class="footer">EAI Tugas 2 - Tugas Kuliah Integrasi Aplikasi Perusahaan</div>
      </div>
    </body>
    </html>
  `);
});

// Setup Swagger UI Route di '/api-docs'
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Mendapatkan daftar semua buku
 *     description: Mengambil seluruh data buku yang tersimpan di database perpustakaan.
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan daftar buku
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 */
app.get('/api/books', (req, res) => {
  res.json(books);
});

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Mendapatkan detail buku berdasarkan ID
 *     description: Mengambil detail satu buku tertentu menggunakan parameter ID.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID unik dari buku yang dicari
 *     responses:
 *       200:
 *         description: Buku ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       404:
 *         description: Buku tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
app.get('/api/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  
  if (!book) {
    return res.status(404).json({ message: `Buku dengan ID ${id} tidak ditemukan` });
  }
  
  res.json(book);
});

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Menambahkan buku baru ke dalam katalog
 *     description: Menambahkan objek buku baru ke database. Field title, author, dan isbn wajib diisi.
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - isbn
 *             properties:
 *               title:
 *                 type: string
 *                 example: 'Negeri 5 Menara'
 *               author:
 *                 type: string
 *                 example: 'Ahmad Fuadi'
 *               isbn:
 *                 type: string
 *                 example: '978-979-22-4845-6'
 *               published_year:
 *                 type: integer
 *                 example: 2009
 *               genre:
 *                 type: string
 *                 example: 'Fiksi / Inspiratif'
 *               status:
 *                 type: string
 *                 enum: [available, borrowed]
 *                 default: available
 *                 example: 'available'
 *     responses:
 *       201:
 *         description: Buku berhasil ditambahkan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Input tidak valid atau kolom wajib kosong
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
app.post('/api/books', (req, res) => {
  const { title, author, isbn, published_year, genre, status } = req.body;

  if (!title || !author || !isbn) {
    return res.status(400).json({ message: 'Kolom title, author, dan isbn wajib diisi!' });
  }

  const newBook = {
    id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
    title,
    author,
    isbn,
    published_year: published_year || null,
    genre: genre || 'General',
    status: status || 'available'
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Memperbarui data buku berdasarkan ID
 *     description: Memperbarui sebagian atau seluruh data buku yang sudah ada berdasarkan ID yang dikirim.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID unik dari buku yang ingin diperbarui
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: 'Bumi Manusia (Edisi Hardcover)'
 *               author:
 *                 type: string
 *                 example: 'Pramoedya Ananta Toer'
 *               isbn:
 *                 type: string
 *                 example: '978-979-97312-3-5'
 *               published_year:
 *                 type: integer
 *                 example: 2005
 *               genre:
 *                 type: string
 *                 example: 'Novel Sejarah'
 *               status:
 *                 type: string
 *                 enum: [available, borrowed]
 *                 example: 'borrowed'
 *     responses:
 *       200:
 *         description: Buku berhasil diperbarui
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       404:
 *         description: Buku tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
app.put('/api/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: `Buku dengan ID ${id} tidak ditemukan` });
  }

  const { title, author, isbn, published_year, genre, status } = req.body;

  const updatedBook = {
    ...books[bookIndex],
    title: title !== undefined ? title : books[bookIndex].title,
    author: author !== undefined ? author : books[bookIndex].author,
    isbn: isbn !== undefined ? isbn : books[bookIndex].isbn,
    published_year: published_year !== undefined ? published_year : books[bookIndex].published_year,
    genre: genre !== undefined ? genre : books[bookIndex].genre,
    status: status !== undefined ? status : books[bookIndex].status
  };

  books[bookIndex] = updatedBook;
  res.json(updatedBook);
});

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Menghapus buku dari katalog berdasarkan ID
 *     description: Menghapus data buku tertentu dari database perpustakaan menggunakan ID.
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID unik dari buku yang ingin dihapus
 *     responses:
 *       200:
 *         description: Buku berhasil dihapus
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: 'Buku dengan ID 1 berhasil dihapus'
 *       404:
 *         description: Buku tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
app.delete('/api/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ message: `Buku dengan ID ${id} tidak ditemukan` });
  }

  books.splice(bookIndex, 1);
  res.json({ message: `Buku dengan ID ${id} berhasil dihapus` });
});

// Menjalankan server Express
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 Server Library API berjalan di http://localhost:${PORT}`);
  console.log(`📖 Swagger UI Dokumentasi: http://localhost:${PORT}/api-docs`);
  console.log(`======================================================\n`);
});
