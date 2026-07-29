const router = require('express').Router();
const authenticate = require('../middlewares/authenticate');
const requireRole = require('../middlewares/requireRole');
const { getAllUsers, deleteUser } = require('../controllers/admin.controller');

router.get('/users', authenticate, requireRole('admin'), getAllUsers);
router.delete('/users/:id', authenticate, requireRole('admin'), deleteUser);

module.exports=router;