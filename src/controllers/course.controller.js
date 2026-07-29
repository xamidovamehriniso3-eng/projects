const { readJSON, writeJSON } = require('../utils/fileHelper');

// POST /api/v1/courses  (Faqat Instructor va Admin)
async function createCourse(req, res, next) {
  try {
    const { title, description, price, category, level } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Sarlavha va tavsif majburiy" });
    }

    const courses = await readJSON('courses.json');

    const newCourse = {
      id: Date.now().toString(),
      title,
      description,
      price: Number(price) || 0,
      category: category || 'general',
      level: level || 'beginner',
      instructorId: req.user.id,
      averageRating: 0,
      reviewsCount: 0,
      modules: [],
      createdAt: new Date().toISOString()
    };

    courses.push(newCourse);
    await writeJSON('courses.json', courses);

    res.status(201).json(newCourse);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/courses  (Filtrlash: category, level, search, price)
async function getCourses(req, res, next) {
  try {
    const { category, level, search, price } = req.query;
    let courses = await readJSON('courses.json');

    if (category) courses = courses.filter(c => c.category === category);
    if (level) courses = courses.filter(c => c.level === level);
    if (search) {
      const q = search.toLowerCase();
      courses = courses.filter(c => c.title.toLowerCase().includes(q));
    }
    if (price === 'free') courses = courses.filter(c => c.price === 0);

    res.json(courses);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/courses/:id
async function getCourseById(req, res, next) {
  try {
    const courses = await readJSON('courses.json');
    const course = courses.find(c => c.id === req.params.id);
    if (!course) return res.status(404).json({ message: "Kurs topilmadi" });
    res.json(course);
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/courses/:id/modules  (Faqat kurs egasi yoki Admin)
async function addModule(req, res, next) {
  try {
    const { title, videoUrl } = req.body;
    if (!title) return res.status(400).json({ message: "Modul sarlavhasi majburiy" });

    const courses = await readJSON('courses.json');
    const course = courses.find(c => c.id === req.params.id);
    if (!course) return res.status(404).json({ message: "Kurs topilmadi" });

    const newModule = {
      id: Date.now().toString(),
      title,
      videoUrl: videoUrl || null,
      file: req.file ? `/uploads/${req.file.filename}` : null
    };

    course.modules.push(newModule);
    await writeJSON('courses.json', courses);

    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/v1/courses/:id  (Faqat kurs egasi yoki Admin)
async function deleteCourse(req, res, next) {
  try {
    let courses = await readJSON('courses.json');
    const exists = courses.find(c => c.id === req.params.id);
    if (!exists) return res.status(404).json({ message: "Kurs topilmadi" });

    courses = courses.filter(c => c.id !== req.params.id);
    await writeJSON('courses.json', courses);

    res.json({ message: "Kurs muvaffaqiyatli o'chirildi" });
  } catch (err) {
    next(err);
  }
}

module.exports = { createCourse,getCourseById,getCourses,addModule,deleteCourse};