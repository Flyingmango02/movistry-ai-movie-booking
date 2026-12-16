const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

// auth middleware
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

router.get('/', authenticate, authorize("movie:view"), movieController.getMoviePage);
router.post('/', authenticate, authorize("movie:create"), movieController.createMovie);
router.get('/:id', authenticate, authorize("movie:view"), movieController.getMovieDetailsPage);
router.put('/:id', authenticate, authorize("movie:update"), movieController.updateMovie);
router.delete('/:id', authenticate, authorize("movie:delete"), movieController.deleteMovie);

module.exports = router;