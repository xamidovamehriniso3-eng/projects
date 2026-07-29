const { verifyToken } = require('../utils/tokenHelper');

/**
 * Authorization header'dan JWT tokenni o'qib, req.user ga yozadi.
 * Token yo'q yoki noto'g'ri bo'lsa 401 qaytaradi.
 */
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: "Token topilmadi. Tizimga kiring." });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token noto'g'ri yoki muddati tugagan" });
  }
}

module.exports = authenticate;