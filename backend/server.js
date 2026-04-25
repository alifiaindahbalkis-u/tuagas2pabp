const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Variabel users untuk menyimpan data sementara
let users = [];

// FUNGSI PEMBANTU: Menambahkan user dummy Alifia saat server pertama kali nyala
const initUser = async () => {
    const hashedPass = await bcrypt.hash('password123', 10);
    users.push({ 
        username: "alifiaindahbalkis@gmail.com", 
        password: hashedPass 
    });
    console.log("siap digunakan!");
};
initUser();

// Middleware Proteksi
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: "Akses ditolak!" });

    jwt.verify(token, process.env.JWT_SECRET || 'RAHASIA_ALIFIA', (err, user) => {
        if (err) return res.status(403).json({ message: "Token tidak valid!" });
        req.user = user;
        next();
    });
};

// Endpoint Register
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    res.status(201).json({ message: "Registrasi Berhasil!" });
});

// Endpoint Login (Generate JWT)
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body; // Flutter ngirim 'username' dan 'password'
    
    // Cari user berdasarkan username
    const user = users.find(u => u.username === username);
    
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign(
            { username: user.username }, 
            process.env.JWT_SECRET || 'RAHASIA_ALIFIA', 
            { expiresIn: '1h' }
        );
        console.log(`Login sukses: ${username}`);
        return res.json({ token });
    }

    console.log(`Login gagal: ${username}`);
    res.status(401).json({ message: "Login Gagal!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server UTS Alifia jalan di port ${PORT}`));