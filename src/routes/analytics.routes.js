const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const requireRole = require('../middlewares/requireRole');
const {
  getInstructorAnalytics, getAdminAnalytics
} = require('../controllers/analytics.controller');

router.get('/instructor', authenticate, requireRole('instructor'), getInstructorAnalytics);
router.get('/admin', authenticate, requireRole('admin'), getAdminAnalytics);

module.exports = router;