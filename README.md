# EduHub Backend

Onlayn kurslar sotiladigan va o'qitiladigan LMS (Learning Management System) platformasining backend qismi.

## Texnologiyalar

- Node.js + Express.js
- Ma'lumotlar saqlash: JSON fayllar (/data papkasida)
- Autentifikatsiya: JWT (access + refresh token)
- Parollar: bcryptjs bilan hash qilinadi
- Fayl yuklash: multer
- RBAC: admin, instructor, student rollari

## O'rnatish

npm install
npm start

Server manzili: http://localhost:5000

Ishga tushirishdan oldin .env faylidagi JWT_SECRETni o'zgartiring.

## Loyiha strukturasi

eduhub-backend/
├── data/              # JSON "ma'lumotlar bazasi" fayllari
├── uploads/           # Yuklangan fayllar (rasm, avatar)
├── src/
│   ├── config/        # .env sozlamalari
│   ├── controllers/   # Har bir modul mantig'i
│   ├── middlewares/    # Auth, RBAC, multer, error handler
│   ├── routes/         # API endpoint'lar
│   ├── utils/          # fileHelper, tokenHelper
│   └── app.js          # Asosiy Express fayli
├── .env
├── .gitignore
├── package.json
└── README.md

## Rollar (RBAC)

admin — Barcha foydalanuvchilar, kurslar va to'lovlarni boshqaradi
instructor — O'z kurslarini yaratadi, modul qo'shadi, statistikasini ko'radi
student — Kurslarni ko'radi, sotib oladi, o'rganadi, sharh qoldiradi

## API Endpoints

### Auth
POST /api/v1/auth/register — Ro'yxatdan o'tish (role: student/instructor)
POST /api/v1/auth/login — Kirish, JWT token olish

### User Profile
GET /api/v1/users/profile — Profilni ko'rish
PUT /api/v1/users/profile — Profilni tahrirlash (avatar fayl bilan)

### Courses
POST /api/v1/courses — Yangi kurs (instructor/admin)
GET /api/v1/courses — Kurslar ro'yxati (?category&level&search&price)
GET /api/v1/courses/:id — Kurs tafsilotlari
POST /api/v1/courses/:id/modules — Modul qo'shish (kurs egasi/admin)
DELETE /api/v1/courses/:id — Kursni o'chirish (kurs egasi/admin)

### Enrollment & Payments
POST /api/v1/courses/:id/enroll — Kursni sotib olish (student)
GET /api/v1/students/my-courses — Mening kurslarim (student)
GET /api/v1/courses/:id/lessons/:lessonId — Dars kontenti (faqat a'zolar)

### Reviews
POST /api/v1/courses/:id/reviews — Sharh qoldirish (faqat a'zo student)
GET /api/v1/courses/:id/reviews — Kurs sharhlari

### Analytics
GET /api/v1/analytics/instructor — O'qituvchi statistikasi
GET /api/v1/analytics/admin — Platforma statistikasi

### Admin
GET /api/v1/admin/users — Barcha foydalanuvchilar
DELETE /api/v1/admin/users/:id — Foydalanuvchini o'chirish

## Git Workflow

main va develop branchlari asosida GitFlow modeli ishlatiladi:

git checkout develop
git checkout -b feature/auth-and-roles
# ... ishlang ...
git commit -m "feat: add user registration and login"
git push origin feature/auth-and-roles

Feature branchlar: feature/auth-and-roles, feature/courses-crud, feature/enrollment-logic, feature/file-upload

Commit qoidasi — Conventional Commits: feat:, fix:, refactor:, docs:, chore: