/**
 * Har qanday kutilmagan xatolikni ushlab, foydalanuvchiga
 * tushunarli va xavfsiz javob qaytaradi (stack trace ko'rsatilmaydi).
 */
function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (err.message && err.message.includes('rasm fayllari')) {
    return res.status(400).json({ message: err.message });
  }

  res.status(err.status || 500).json({
    message: err.message || "Serverda kutilmagan xatolik yuz berdi"
  });
}

module.exports = errorHandler;