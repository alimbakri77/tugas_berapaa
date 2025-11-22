const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoute = require('./routes/authRoute');
const itemRoute = require('./routes/itemRoute');
const postRoute = require('./routes/postRoute');

const app = express();

// ========================
// MIDDLEWARE
// ========================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================
// ROUTES
// ========================
app.use('/api/auth', authRoute);
app.use('/api/items', itemRoute);
app.use('/api/posts', postRoute);

// Test route
app.get('/api/test', (req, res) => {
    res.json({ message: 'API berjalan dengan baik' });
});

// ========================
// ERROR HANDLING
// ========================

// 404 Not Found
app.use((req, res) => {
    res.status(404).json({ message: 'Route tidak ditemukan' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({ 
        message: err.message || 'Terjadi kesalahan di server' 
    });
});

// ========================
// SERVER STARTUP
// ========================
const PORT = process.env.PORT || 3000;

sequelize.authenticate()
    .then(() => {
        console.log('✅ Database Tersambung');
        return sequelize.sync({ alter: true });
    })
    .then(() => {
        console.log('✅ Models synced');
        app.listen(PORT, () => {
            console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
            console.log(`\n📚 API Endpoints:`);
            console.log(`  POST   /api/auth/register        - Daftar akun`);
            console.log(`  POST   /api/auth/login           - Login`);
            console.log(`  GET    /api/auth/profile         - Lihat profil (perlu token)`);
            console.log(`  POST   /api/items                - Buat item (perlu token)`);
            console.log(`  GET    /api/items                - Lihat semua item (perlu token)`);
            console.log(`  GET    /api/items/:id            - Lihat item spesifik (perlu token)`);
            console.log(`  PUT    /api/items/:id            - Edit item (perlu token)`);
            console.log(`  DELETE /api/items/:id            - Hapus item (perlu token)`);
            console.log(`  POST   /api/posts                - Buat post (perlu token)`);
            console.log(`  GET    /api/posts                - Lihat semua post (perlu token)`);
            console.log(`  GET    /api/posts/:id            - Lihat post spesifik (perlu token)`);
            console.log(`  PUT    /api/posts/:id            - Edit post (perlu token)`);
            console.log(`  DELETE /api/posts/:id            - Hapus post (perlu token)\n`);
        });
    })
    .catch(err => {
        console.error('❌ Database tidak tersambung:', err.message);
        process.exit(1);
    });