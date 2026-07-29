const { readJSON, writeJSON } = require('../utils/fileHelper');

// POST /api/v1/courses/:id/enroll  (Faqat Student)
async function enrollCourse(req, res, next) {
  try {
    const studentId = req.user.id;
    const courseId = req.params.id;

    const courses = await readJSON('courses.json');
    const course = courses.find(c => c.id === courseId);
    if (!course) return res.status(404).json({ message: "Kurs topilmadi" });

    const enrollments = await readJSON('enrollments.json');
    const alreadyEnrolled = enrollments.find(
      e => e.studentId === studentId && e.courseId === courseId
    );
    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Siz bu kursga allaqachon a'zosiz" });
    }

    const newEnrollment = {
      id: Date.now().toString(),
      studentId,
      courseId,
      enrolledAt: new Date().toISOString()
    };
    enrollments.push(newEnrollment);
    await writeJSON('enrollments.json', enrollments);

    // To'lov simulyatsiyasi
    const transactions = await readJSON('transactions.json');
    transactions.push({
      id: Date.now().toString(),
      studentId,
      courseId,
      amount: course.price,
      status: 'success',
      createdAt: new Date().toISOString()
    });
    await writeJSON('transactions.json', transactions);

    res.status(201).json({
      message: "Kursga muvaffaqiyatli yozildingiz",
      enrollment: newEnrollment
    });
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/students/my-courses  (Faqat Student)
async function getMyCourses(req, res, next) {
  try {
    const studentId = req.user.id;
    const enrollments = await readJSON('enrollments.json');
    const myEnrollments = enrollments.filter(e => e.studentId === studentId);

    const courses = await readJSON('courses.json');
    const myCourses = courses.filter(c =>
      myEnrollments.some(e => e.courseId === c.id)
    );

    res.json(myCourses);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/courses/:id/lessons/:lessonId  (Faqat a'zo bo'lgan student)
async function getLessonContent(req, res, next) {
  try {
    const courses = await readJSON('courses.json');
    const course = courses.find(c => c.id === req.params.id);
    if (!course) return res.status(404).json({ message: "Kurs topilmadi" });

    const lesson = course.modules.find(m => m.id === req.params.lessonId);
    if (!lesson) return res.status(404).json({ message: "Dars topilmadi" });

    res.json(lesson);
  } catch (err) {
    next(err);
  }
}

module.exports = { enrollCourse,getMyCourses,getLessonContent};