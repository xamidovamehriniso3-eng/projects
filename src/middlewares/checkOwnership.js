const { readJSON } = require('../utils/fileHelper');

/**
 * Faqat kurs egasi (instructor) yoki admin shu kursni o'zgartira/o'chira oladi.
 * Topilgan kursni req.course ga saqlaydi, keyingi controller qayta o'qimasin uchun.
 */
async function checkOwnership(req, res, next) {
  const courses = await readJSON('courses.json');
  const course = courses.find(c => c.id === req.params.id);

  if (!course) {
    return res.status(404).json({ message: "Kurs topilmadi" });
  }

  if (course.instructorId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: "Bu sizning kursingiz emas" });
  }

  req.course = course;
  next();
}

module.exports =checkOwnership;