// app.js

const express = require('express');

// Impor koneksi 'pool' dari file config.js
const pool = require('./koneksi.js'); // <-- Perhatikan path './'

const app = express();
const PORT = 3000;

// Route utama untuk testing
app.get('/', (req, res) => {
    // Cukup gunakan 'pool' yang sudah diimpor
    pool.query('SELECT NOW() as waktu_server_db', (error, results) => {
        if (error) {
            console.error("Gagal terhubung ke database:", error);
            res.status(500).send(`
                <h1>❌ Gagal terhubung ke Database MariaDB</h1>
                <p><b>Error:</b> ${error.message}</p>
            `);
            return;
        }

        const waktuDb = results[0].waktu_server_db;
        res.send(`
            <h1>✅ Sukses Terhubung ke Database MariaDB!</h1>
            <p>Konfigurasi database sekarang berada di file terpisah.</p>
            <p>Waktu di server database saat ini adalah: <b>${waktuDb}</b></p>
        `);
    });
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`🚀 Server Node.js berjalan di http://localhost:${PORT}`);
});