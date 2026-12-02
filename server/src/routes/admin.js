const router = require('express').Router();
const ctrl = require('../controllers/adminController');
const { protect, requireRole } = require('../middleware/auth');

// Toàn bộ /api/admin/* yêu cầu đăng nhập VÀ vai trò admin
router.use(protect, requireRole('admin'));
router.get('/users', ctrl.listUsers);
router.post('/users', ctrl.createUser);
router.put('/users/:id', ctrl.updateUser);
router.delete('/users/:id', ctrl.deleteUser);

module.exports = router;
