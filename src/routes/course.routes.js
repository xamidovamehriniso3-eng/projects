const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const requireRole = require('../middlewares/requireRole');
const checkOwnership = require('../middlewares/checkOwnership');
const upload = require('../middlewares/upload');
const {
  createCourse, getCourses, getCourseById, addModule, deleteCourse
} = require('../controllers/course.controller');

router.post('/', authenticate, requireRole('instructor', 'admin'), createCourse);
router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post(
  '/:id/modules',
  authenticate,
  requireRole('instructor', 'admin'),
  checkOwnership,
  upload.single('file'),
  addModule
);
router.delete('/:id', authenticate, checkOwnership, deleteCourse);

module.exports=router;