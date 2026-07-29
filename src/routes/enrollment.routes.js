const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const requireRole = require('../middlewares/requireRole');
const checkEnrollment = require('../middlewares/checkEnrollment');
const {
  enrollCourse, getMyCourses, getLessonContent
} = require('../controllers/enrollment.controller');

// Diqqat: bu route'lar app.js da ikkita bazaga ulanadi:
// '/courses' va '/students'

router.post('/courses/:id/enroll', authenticate, requireRole('student'), enrollCourse);
router.get('/students/my-courses', authenticate, requireRole('student'), getMyCourses);
router.get('/courses/:id/lessons/:lessonId', authenticate, checkEnrollment, getLessonContent);

module.exports=router;