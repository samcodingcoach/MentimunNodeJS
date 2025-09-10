// config.js

const mysql = require('mysql2');

// ===============================================================
// KONFIGURASI KONEKSI DATABASE
// Semua informasi sensitif ada di sini.
// ===============================================================
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'samsu', // --> GANTI DENGAN PASSWORD ANDA
    database: 'resto007'  // --> GANTI DENGAN NAMA DATABASE ANDA
};

// Membuat connection pool
const pool = mysql.createPool(dbConfig);

// Ekspor 'pool' agar bisa digunakan oleh file lain (seperti app.js)
module.exports = pool;