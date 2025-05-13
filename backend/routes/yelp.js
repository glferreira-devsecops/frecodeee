const express = require('express');
const router = express.Router();
const yelpController = require('../controllers/yelpController');

// Rota pública para buscar bares
router.get('/search', yelpController.searchBars);

module.exports = router;