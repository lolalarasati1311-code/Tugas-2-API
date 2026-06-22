const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Library Management API (EAI Tugas 2)',
      version: '1.0.0',
      description: 'API RESTful sederhana untuk mengelola katalog buku perpustakaan. API ini mendukung operasi CRUD lengkap dan didokumentasikan menggunakan Swagger UI.',
      contact: {
        name: 'Tim Mahasiswa',
        email: 'support@student.ac.id'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Server Lokal (Development)'
      }
    ],
    components: {
      schemas: {
        Book: {
          type: 'object',
          required: ['title', 'author', 'isbn'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID unik buku (dibuat otomatis oleh server)',
              example: 1
            },
            title: {
              type: 'string',
              description: 'Judul buku',
              example: 'Bumi Manusia'
            },
            author: {
              type: 'string',
              description: 'Nama penulis/pengarang buku',
              example: 'Pramoedya Ananta Toer'
            },
            isbn: {
              type: 'string',
              description: 'Nomor Standar Buku Internasional (ISBN)',
              example: '978-979-97312-3-5'
            },
            published_year: {
              type: 'integer',
              description: 'Tahun terbit buku',
              example: 1980
            },
            genre: {
              type: 'string',
              description: 'Genre atau kategori buku',
              example: 'Fiksi Sejarah'
            },
            status: {
              type: 'string',
              description: 'Status ketersediaan buku',
              enum: ['available', 'borrowed'],
              default: 'available',
              example: 'available'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Buku dengan ID 1 tidak ditemukan'
            }
          }
        }
      }
    }
  },
  // Lokasi file yang berisi anotasi JSDoc untuk rute API
  apis: ['./server.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
