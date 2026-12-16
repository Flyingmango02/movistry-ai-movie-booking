const express = require('express');
const router = express.Router();

const movieRoutes = require('./movieRoutes');
const bookingRoutes = require('./bookingRoutes');
const customerRoutes = require('./customerRoutes');
const authRoutes = require('./authRoutes');

router.use('/movies', movieRoutes);
router.use('/bookings', bookingRoutes);
router.use('/customers', customerRoutes);
router.use('/auth', authRoutes);

module.exports = router;