const express = require('express');
const db = require('better-sqlite3')('users.db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Деректер қорын баптау
db.exec("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE, password TEXT)");

// 🔐 Тіркелу (Register)
app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    try {
        db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)").run(name, email, hashed);
        res.json({ success: true });
    } catch (e) { res.status(400).json({ error: "Email тіркелген" }); }
});

// 🔑 Кіру (Login)
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user.id, name: user.name }, 'SECRET_KEY');
        res.json({ token, name: user.name });
    } else { res.status(401).json({ error: "Қате мәлімет" }); }
});

// 🤖 AI Chat Endpoint (Simulated)
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    // Бұл жерге ChatGPT API жалғауға болады
    res.json({ reply: `Сәлем! "${message}" туралы сұрағыңыз қабылданды. Маңғыстау бойынша көмектесуге дайынмын.` });
});

app.listen(3000, () => console.log('Server: http://localhost:3000'));