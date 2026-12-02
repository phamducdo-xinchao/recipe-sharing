const router = require('express').Router();
const ctrl = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.put('/me', ctrl.updateMe);
router.put('/me/password', ctrl.changePassword);

module.exports = router;
