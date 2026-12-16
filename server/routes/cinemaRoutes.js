const express = require('express');
const router = express.Router();

// auth middleware
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const cinemaController = require('../controllers/cinemaController');

router.get('/', authenticate, cinemaController.getCinemas);

module.exports = router;