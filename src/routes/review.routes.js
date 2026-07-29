const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const requireRole = require('../middlewares/requireRole');
const checkEnrollment = require('../middlewares/checkEnrollment');
const { addReview, getReviews } = require('../controllers/review.controller');

router.post('/courses/:id/reviews', authenticate, requireRole('student'), checkEnrollment, addReview);
router.get('/courses/:id/reviews', getReviews);

module.exports =router;