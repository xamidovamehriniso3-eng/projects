const express = require('express');
const cors = require('cors');
const path = require('path');
const { PORT } = require('./config/config');

const errorHandler = require('./middlewares/errorHandler');

// Route fayllari
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const courseRoutes = require('./routes/course.routes');
const enrollmentRoutes = require('./routes/enrollment.routes');
const reviewRoutes = require('./routes/review.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

// Global middleware'lar
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Yuklangan fayllarni statik tarzda ko'rsatish (masalan, avatar rasmlar)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API route'lar
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/courses', courseRoutes);

// enrollment.routes.js o'z ichida '/courses/...' va '/students/...' prefikslarini o'zi belgilaydi
app.use('/api/v1', enrollmentRoutes);
app.use('/api/v1', reviewRoutes);

app.use('/api/v1/analytics', analyticsRoutes);
app.use('/api/v1/admin', adminRoutes);

// Server ishlab turganini tekshirish uchun oddiy endpoint
app.get('/', (req, res) => {
  res.json({ message: "EduHub backend ishlamoqda 🚀" });
});

// 404 - topilmagan route'lar uchun
app.use((req, res) => {
  res.status(404).json({ message: "So'ralgan endpoint topilmadi" });
});

// Global xato ushlovchi (har doim eng oxirida bo'lishi kerak)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Server http://localhost:${PORT} portida ishga tushdi`);
});