const User = require('../models/User');
const { HttpError } = require('../middleware/error');
const { publicUser } = require('./authController');
const wrap = require('../utils/wrap');

// PUT /api/users/me : user tự sửa hồ sơ (đổi tên hiển thị)
exports.updateMe = wrap(async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  if (!name) throw new HttpError(400, 'Tên không được để trống');
  req.user.name = name;
  await req.user.save();
  res.json({ user: publicUser(req.user) });
});

// PUT /api/users/me/password : đổi mật khẩu (phải nhập đúng mật khẩu hiện tại)
exports.changePassword = wrap(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    throw new HttpError(400, 'Vui lòng nhập đủ mật khẩu hiện tại và mật khẩu mới');
  }
  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.comparePassword(currentPassword))) {
    throw new HttpError(400, 'Mật khẩu hiện tại không đúng');
  }
  user.password = newPassword; // pre('save') tự băm bcrypt và kiểm tra tối thiểu 6 ký tự
  await user.save();
  res.json({ message: 'Đã đổi mật khẩu' });
});
