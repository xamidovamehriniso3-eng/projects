/**
 * Faqat ruxsat berilgan rollar so'rovni davom ettira oladi.
 * Masalan: requireRole('admin'), requireRole('instructor', 'admin')
 */
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Bu amal uchun ruxsatingiz yo'q" });
    }
    next();
  };
}

module.exports = requireRole;