const express = require('express');
const router = express.Router();
const barController = require('../controllers/barController');
const authMiddleware = require('../middleware/authMiddleware');

// Adicionar presença (rota protegida)
router.post('/add', authMiddleware, barController.addPresence);

// Remover presença (rota protegida)
router.post('/remove', authMiddleware, barController.removePresence);

module.exports = router;