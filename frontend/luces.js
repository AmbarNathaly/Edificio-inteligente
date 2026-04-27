const express = require('express');
const router = express.Router();
const db = require('../backend/db');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, (req, res) => {
    db.query('SELECT estado FROM luces WHERE id=1', (err, result) => {
        res.json(result[0]);
    });
});

router.post('/', auth, (req, res) => {
    const { estado } = req.body;

    db.query(
        'UPDATE luces SET estado=? WHERE id=1',
        [estado],
        () => res.json({ estado })
    );
});

module.exports = router;