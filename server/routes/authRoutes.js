const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');

const authController = require('../controllers/authController');

// Login routes
router.post('/login', authController.login);
router.get('/me', authenticate, authController.getMe);

// Register routes
router.post('/register', authController.register);

module.exports = router;