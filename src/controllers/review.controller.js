const { readJSON, writeJSON } = require('../utils/fileHelper');

async function updateAverageRating(courseId, reviews) {
  const courseReviews = reviews.filter(r => r.courseId === courseId);
  const total = courseReviews.reduce((sum, r) => sum + r.rating, 0);
  const average = courseReviews.length ? total / courseReviews.length : 0;

  const courses = await readJSON('courses.json');
  const course = courses.find(c => c.id === courseId);
  if (course) {
    course.averageRating = Math.round(average * 10) / 10;
    course.reviewsCount = courseReviews.length;
    await writeJSON('courses.json', courses);
  }
}

// POST /api/v1/courses/:id/reviews  (Faqat kursni sotib olgan student)
async function addReview(req, res, next) {
  try {
    const { rating, comment } = req.body;
    const studentId = req.user.id;
    const courseId = req.params.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Baho 1 dan 5 gacha bo'lishi kerak" });
    }

    const reviews = await readJSON('reviews.json');
    const alreadyReviewed = reviews.find(
      r => r.studentId === studentId && r.courseId === courseId
    );
    if (alreadyReviewed) {
      return res.status(400).json({ message: "Siz bu kursga allaqachon sharh qoldirgansiz" });
    }

    const newReview = {
      id: Date.now().toString(),
      studentId,
      courseId,
      rating: Number(rating),
      comment: comment || '',
      createdAt: new Date().toISOString()
    };
    reviews.push(newReview);
    await writeJSON('reviews.json', reviews);

    await updateAverageRating(courseId, reviews);

    res.status(201).json(newReview);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/courses/:id/reviews
async function getReviews(req, res, next) {
  try {
    const reviews = await readJSON('reviews.json');
    const courseReviews = reviews.filter(r => r.courseId === req.params.id);
    res.json(courseReviews);
  } catch (err) {
    next(err);
  }
}

module.exports ={ addReview,getReviews};