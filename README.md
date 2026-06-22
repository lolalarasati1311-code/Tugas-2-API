# Library Management API (EAI Tugas 2)

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2014.0.0-blue.svg?style=flat-square&logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/express-v4.19.2-green.svg?style=flat-square&logo=express)](https://expressjs.com/)
[![OpenAPI Spec](https://img.shields.io/badge/openapi-3.0.0-red.svg?style=flat-square&logo=openapi-initiative)](https://swagger.io/)
[![Swagger](https://img.shields.io/badge/swagger-UI-brightgreen.svg?style=flat-square&logo=swagger)](https://swagger.io/tools/swagger-ui/)

RESTful API sederhana untuk mengelola katalog buku perpustakaan yang dirancang untuk memenuhi **Tugas 2 Mata Kuliah Integrasi Aplikasi Perusahaan (Enterprise Application Integration - EAI)**. Proyek ini dilengkapi dengan dokumentasi interaktif **Swagger UI** untuk memudahkan pengujian endpoint.

---

## Fitur Utama

- **Operasi CRUD Lengkap**: Tambah, Lihat, Edit, dan Hapus data buku.
- **Auto-generated Documentation**: Menggunakan `swagger-jsdoc` untuk membuat OpenAPI Specification langsung dari anotasi kode JS.
- **Interaktif**: Uji coba API secara langsung di browser menggunakan fitur *Try it out* dari Swagger UI.
- **In-Memory Database**: Menggunakan struktur data memori lokal (array) sehingga siap dijalankan secara instan tanpa konfigurasi database tambahan.

---

## Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Dokumentasi**: [Swagger UI Express](https://www.npmjs.com/package/swagger-ui-express) & [Swagger JSDoc](https://www.npmjs.com/package/swagger-jsdoc)
- **Development Tool**: [Nodemon](https://nodemon.io/) (auto-reload server)

---

## Struktur Repositori

```text
EAI TUGAS 2/
├── package.json        # Konfigurasi proyek dan daftar dependensi
├── server.js           # Server utama Express, rute API, dan anotasi Swagger JSDoc
├── swagger.js          # Konfigurasi metadata dan skema OpenAPI Swagger
└── README.md           # Dokumentasi proyek (File ini)
```

---

## Cara Instalasi & Menjalankan Lokal

### 1. Klon Repositori
```bash
git clone https://github.com/username/eai-tugas-2.git
cd eai-tugas-2
```
*(Sesuaikan URL repositori dengan GitHub Anda)*

### 2. Instal Dependensi
Pastikan Node.js sudah terpasang di sistem Anda. Pasang paket npm yang diperlukan:
```bash
npm install
```

### 3. Jalankan Server
Untuk mode pengembangan (disertai fitur *live-reload* saat kode diubah):
```bash
npm run dev
```
Untuk menjalankan server secara normal:
```bash
npm start
```

### 4. Akses Aplikasi
- **Halaman Utama**: [http://localhost:3000](http://localhost:3000)
- **Swagger UI**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

---

## Dokumentasi Endpoint API

Berikut adalah rancangan spesifikasi endpoint yang tersedia pada Library API:

### 1. Mendapatkan Semua Buku
Mengambil seluruh data buku yang tersimpan di sistem perpustakaan.

- **URL**: `/api/books`
- **Method**: `GET`
- **Headers**: `Accept: application/json`
- **Response Sukses (`200 OK`)**:
  ```json
  [
    {
      "id": 1,
      "title": "Bumi Manusia",
      "author": "Pramoedya Ananta Toer",
      "isbn": "978-979-97312-3-5",
      "published_year": 1980,
      "genre": "Fiksi Sejarah",
      "status": "available"
    }
  ]
  ```

---

### 2. Mendapatkan Detail Buku berdasarkan ID
Mengambil data satu buku spesifik berdasarkan ID uniknya.

- **URL**: `/api/books/{id}`
- **Method**: `GET`
- **Headers**: `Accept: application/json`
- **URL Parameter**: `id` (integer, wajib) - contoh: `/api/books/1`
- **Response Sukses (`200 OK`)**:
  ```json
  {
    "id": 1,
    "title": "Bumi Manusia",
    "author": "Pramoedya Ananta Toer",
    "isbn": "978-979-97312-3-5",
    "published_year": 1980,
    "genre": "Fiksi Sejarah",
    "status": "available"
  }
  ```
- **Response Gagal (`404 Not Found`)**:
  ```json
  {
    "message": "Buku dengan ID 99 tidak ditemukan"
  }
  ```

---

### 3. Menambahkan Buku Baru
Menambahkan objek buku baru ke dalam katalog perpustakaan.

- **URL**: `/api/books`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body (JSON)**:
  ```json
  {
    "title": "Laskar Pelangi",
    "author": "Andrea Hirata",
    "isbn": "978-979-3062-79-1",
    "published_year": 2005,
    "genre": "Drama",
    "status": "available"
  }
  ```
- **Response Sukses (`201 Created`)**:
  ```json
  {
    "id": 4,
    "title": "Laskar Pelangi",
    "author": "Andrea Hirata",
    "isbn": "978-979-3062-79-1",
    "published_year": 2005,
    "genre": "Drama",
    "status": "available"
  }
  ```
- **Response Gagal (`400 Bad Request`)**:
  ```json
  {
    "message": "Kolom title, author, dan isbn wajib diisi!"
  }
  ```

---

### 4. Memperbarui Data Buku
Memperbarui data buku yang sudah ada berdasarkan ID. Anda dapat mengirimkan field yang ingin diperbarui saja.

- **URL**: `/api/books/{id}`
- **Method**: `PUT`
- **Headers**: `Content-Type: application/json`
- **URL Parameter**: `id` (integer, wajib)
- **Request Body (JSON)**:
  ```json
  {
    "status": "borrowed"
  }
  ```
- **Response Sukses (`200 OK`)**:
  ```json
  {
    "id": 1,
    "title": "Bumi Manusia",
    "author": "Pramoedya Ananta Toer",
    "isbn": "978-979-97312-3-5",
    "published_year": 1980,
    "genre": "Fiksi Sejarah",
    "status": "borrowed"
  }
  ```
- **Response Gagal (`404 Not Found`)**:
  ```json
  {
    "message": "Buku dengan ID 99 tidak ditemukan"
  }
  ```

---

### 5. Menghapus Buku
Menghapus data buku tertentu secara permanen dari sistem.

- **URL**: `/api/books/{id}`
- **Method**: `DELETE`
- **Headers**: `Accept: application/json`
- **URL Parameter**: `id` (integer, wajib)
- **Response Sukses (`200 OK`)**:
  ```json
  {
    "message": "Buku dengan ID 1 berhasil dihapus"
  }
  ```
- **Response Gagal (`404 Not Found`)**:
  ```json
  {
    "message": "Buku dengan ID 99 tidak ditemukan"
  }
  ```

---

## Demo Antarmuka Swagger UI
Berikut adalah gambaran antarmuka interaktif yang dapat Anda akses setelah menjalankan proyek secara lokal:

1. Jalankan aplikasi (`npm run dev`).
2. Masuk ke url [http://localhost:3000/api-docs](http://localhost:3000/api-docs).
3. Anda dapat langsung mengklik tombol **Try it out** pada masing-masing rute untuk mengirim request langsung ke server lokal dan melihat responsenya secara real-time.
