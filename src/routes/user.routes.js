const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const upload = require('../middlewares/upload');
const { getProfile, updateProfile } = require('../controllers/user.controller');

router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, upload.single('avatar'), updateProfile);

module.exports=router;