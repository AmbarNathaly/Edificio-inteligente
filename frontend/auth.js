const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// REGISTRO
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hash = await bcrypt.hash(password, 10);

    db.query(
        'INSERT INTO usuarios (username, password) VALUES (?, ?)',
        [username, hash],
        (err) => {
            if (err) return res.status(400).json({ msg: "Usuario existe" });
            res.json({ msg: "Usuario creado" });
        }
    );
});

// LOGIN
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    db.query(
        'SELECT * FROM usuarios WHERE username=?',
        [username],
        async (err, result) => {

            if (result.length === 0) return res.json({ success: false });

            const valid = await bcrypt.compare(password, result[0].password);

            if (!valid) return res.json({ success: false });

            const token = jwt.sign({ id: result[0].id }, process.env.JWT_SECRET);

            res.json({ success: true, token });
        }
    );
});

module.exports = router;