const { readJSON } = require('../utils/fileHelper');

/**
 * Faqat shu kursni sotib olgan (enrolled) student darsni ko'ra oladi
 * yoki sharh qoldira oladi. Admin va kurs egasi (instructor) cheklovsiz o'tadi.
 */
async function checkEnrollment(req, res, next) {
  if (req.user.role === 'admin') return next();

  const courses = await readJSON('courses.json');
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ message: "Kurs topilmadi" });

  if (course.instructorId === req.user.id) {
    req.course = course;
    return next();
  }

  const enrollments = await readJSON('enrollments.json');
  const enrolled = enrollments.find(
    e => e.studentId === req.user.id && e.courseId === req.params.id
  );

  if (!enrolled) {
    return res.status(403).json({
      message: "Bu amal uchun avval kursni sotib olishingiz kerak"
    });
  }

  req.course = course;
  next();
}

module.exports = checkEnrollment;