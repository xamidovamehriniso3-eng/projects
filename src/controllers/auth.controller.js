const bcrypt = require('bcryptjs');
const { readJSON, writeJSON } = require('../utils/fileHelper');
const { generateAccessToken, generateRefreshToken } = require('../utils/tokenHelper');

// POST /api/v1/auth/register
async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Ism, email va parol majburiy" });
    }

    if (!['student', 'instructor'].includes(role)) {
      return res.status(400).json({ message: "Rol faqat 'student' yoki 'instructor' bo'lishi mumkin" });
    }

    const users = await readJSON('users.json');
    const exists = users.find(u => u.email === email);
    if (exists) {
      return res.status(400).json({ message: "Bu email allaqachon ro'yxatdan o'tgan" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      role,
      avatar: null,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await writeJSON('users.json', users);

    const { password: _, ...userSafe } = newUser;
    res.status(201).json({ message: "Ro'yxatdan muvaffaqiyatli o'tildi", user: userSafe });
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email va parol majburiy" });
    }

    const users = await readJSON('users.json');
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(404).json({ message: "Bunday foydalanuvchi topilmadi" });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: "Email yoki parol noto'g'ri" });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({
      message: "Tizimga muvaffaqiyatli kirildi",
      accessToken,
      refreshToken,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {register, login };