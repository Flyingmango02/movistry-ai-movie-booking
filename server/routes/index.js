const express = require('express');
const router = express.Router();

const movieRoutes = require('./movieRoutes');
const bookingRoutes = require('./bookingRoutes');
const customerRoutes = require('./customerRoutes');
const authRoutes = require('./authRoutes');
const cinemaRoutes = require('./cinemaRoutes');

router.use('/movies', movieRoutes);
router.use('/bookings', bookingRoutes);
router.use('/customers', customerRoutes);
router.use('/auth', authRoutes);
router.use('/cinemas', cinemaRoutes);

module.exports = router;