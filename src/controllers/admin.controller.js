const { readJSON, writeJSON } = require('../utils/fileHelper');

// GET /api/v1/admin/users  (Faqat Admin)
async function getAllUsers(req, res, next) {
  try {
    const users = await readJSON('users.json');
    const safeUsers = users.map(({ password, ...u }) => u);
    res.json(safeUsers);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/v1/admin/users/:id  (Faqat Admin)
async function deleteUser(req, res, next) {
  try {
    let users = await readJSON('users.json');
    const exists = users.find(u => u.id === req.params.id);
    if (!exists) return res.status(404).json({ message: "Foydalanuvchi topilmadi" });

    users = users.filter(u => u.id !== req.params.id);
    await writeJSON('users.json', users);

    res.json({ message: "Foydalanuvchi o'chirildi" });
  } catch (err) {
    next(err);
  }
}

module.exports = {getAllUsers,deleteUser};