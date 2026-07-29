const { readJSON } = require('../utils/fileHelper');

async function getInstructorAnalytics(req, res, next) {
  try {
    const instructorId = req.user.id;

    const courses = await readJSON('courses.json');
    const myCourses = courses.filter(c => c.instructorId === instructorId);
    const myCourseIds = myCourses.map(c => c.id);

    const enrollments = await readJSON('enrollments.json');
    const myEnrollments = enrollments.filter(e => myCourseIds.includes(e.courseId));

    const transactions = await readJSON('transactions.json');
    const myTransactions = transactions.filter(t => myCourseIds.includes(t.courseId));

    const totalRevenue = myTransactions.reduce((sum, t) => sum + t.amount, 0);
    const uniqueStudents = new Set(myEnrollments.map(e => e.studentId)).size;

    res.json({
      totalCourses: myCourses.length,
      totalSales: myEnrollments.length,
      totalRevenue,
      totalStudents: uniqueStudents,
      courses: myCourses.map(c => ({
        id: c.id,
        title: c.title,
        sales: myEnrollments.filter(e => e.courseId === c.id).length,
        averageRating: c.averageRating || 0
      }))
    });
  } catch (err) {
    next(err);
  }
}

async function getAdminAnalytics(req, res, next) {
  try {
    const users = await readJSON('users.json');
    const courses = await readJSON('courses.json');
    const transactions = await readJSON('transactions.json');
    const enrollments = await readJSON('enrollments.json');

    const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);

    const salesPerCourse = courses.map(c => ({
      id: c.id,
      title: c.title,
      sales: enrollments.filter(e => e.courseId === c.id).length
    })).sort((a, b) => b.sales - a.sales);

    res.json({
      totalUsers: users.length,
      totalStudents: users.filter(u => u.role === 'student').length,
      totalInstructors: users.filter(u => u.role === 'instructor').length,
      totalCourses: courses.length,
      totalRevenue,
      totalTransactions: transactions.length,
      topCourses: salesPerCourse.slice(0, 5)
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getInstructorAnalytics, getAdminAnalytics };