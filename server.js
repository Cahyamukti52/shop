const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Mengaktifkan izin akses agar index.html bisa mengambil data produk
app.use(cors());
app.use(express.json());

// 6 Data produk toko online yang valid dan rapi
let products = [
    { id: 1, name: "Smartphone X Pro", price: 4500000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
    { id: 2, name: "Wireless Headphone Bass", price: 850000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 3, name: "Smartwatch Series X", price: 1250000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 4, name: "Mechanical Keyboard RGB", price: 650000, image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500" },
    { id: 5, name: "Wireless Gaming Mouse", price: 420000, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500" },
    { id: 6, name: "UltraWide Monitor 24\"", price: 2100000, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" }
];

// API 1: Mengirimkan daftar 6 produk ke halaman utama
app.get('/api/products', (req, res) => {
    res.json(products);
});

// API 2: Memproses data checkout dari keranjang belanja
app.post('/api/checkout', (req, res) => {
    const cart = req.body;
    
    if (!cart || cart.length === 0) {
        return res.status(400).json({ status: "gagal", message: "Keranjang belanja kosong" });
    }

    // Membuat ID Transaksi acak unik otomatis (Contoh: TRX-12345)
    const idPesanan = "TRX-" + Math.floor(10000 + Math.random() * 90000);

    // Kirim balasan sukses ke halaman index.html
    res.json({
        status: "sukses",
        id_pesanan: idPesanan
    });
});

// Jalankan server pada port 3000
app.listen(PORT, () => {
    console.log(`Server Backend berjalan lancar di http://localhost:${PORT}`);
});