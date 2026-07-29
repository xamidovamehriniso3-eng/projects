const { readJSON, writeJSON } = require('../utils/fileHelper');

// GET /api/v1/users/profile
async function getProfile(req, res, next) {
  try {
    const users = await readJSON('users.json');
    const user = users.find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: "Foydalanuvchi topilmadi" });

    const { password, ...userSafe } = user;
    res.json(userSafe);
  } catch (err) {
    next(err);
  }
}

// PUT /api/v1/users/profile
async function updateProfile(req, res, next) {
  try {
    const users = await readJSON('users.json');
    const userIndex = users.findIndex(u => u.id === req.user.id);
    if (userIndex === -1) return res.status(404).json({ message: "Foydalanuvchi topilmadi" });

    const { name, bio } = req.body;
    if (name) users[userIndex].name = name;
    if (bio) users[userIndex].bio = bio;

    // Agar multer orqali avatar fayl yuklangan bo'lsa
    if (req.file) {
      users[userIndex].avatar = `/uploads/${req.file.filename}`;
    }

    await writeJSON('users.json', users);

    const { password, ...userSafe } = users[userIndex];
    res.json({ message: "Profil yangilandi", user: userSafe });
  } catch (err) {
    next(err);
  }
}

module.exports = {getProfile, updateProfile };