const express = require('express');
const router = express.Router();

// auth middleware
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const cinemaController = require('../controllers/cinemaController');
const hallController = require('../controllers/hallController');

router.get('/', authenticate, cinemaController.getCinemas);
router.get('/:cinemaId/halls', authenticate, authorize("hall:view"), hallController.getHallsByCinema);
router.post('/', cinemaController.createCinema);

module.exports = router;