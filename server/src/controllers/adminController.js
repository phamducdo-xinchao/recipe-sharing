const User = require('../models/User');
const { HttpError } = require('../middleware/error');
const wrap = require('../utils/wrap');

const isText = (v) => typeof v === 'string' && v.trim() !== '';
const ROLES = ['user', 'admin'];

const adminView = (u) => ({
  id: String(u._id),
  name: u.name,
  email: u.email,
  role: u.role,
  createdAt: u.createdAt,
});

// GET /api/admin/users : danh sách người dùng (mới nhất trước)
exports.listUsers = wrap(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users.map(adminView));
});

// POST /api/admin/users : admin tạo tài khoản mới (được chọn vai trò)  (201)
exports.createUser = wrap(async (req, res) => {
  const { name, email, password, role = 'user' } = req.body;
  if (!isText(name) || !isText(email) || !isText(password)) {
    throw new HttpError(400, 'Vui lòng nhập đủ tên, email và mật khẩu');
  }
  if (!ROLES.includes(role)) throw new HttpError(400, 'Vai trò không hợp lệ');
  if (await User.exists({ email: email.toLowerCase().trim() })) {
    throw new HttpError(409, 'Email này đã được đăng ký');
  }
  const u = await User.create({ name, email, password, role });
  res.status(201).json(adminView(u));
});

// PUT /api/admin/users/:id : sửa tên, vai trò (và đặt lại mật khẩu nếu có gửi)
exports.updateUser = wrap(async (req, res) => {
  const u = await User.findById(req.params.id);
  if (!u) throw new HttpError(404, 'Không tìm thấy người dùng');
  const { name, role, password } = req.body;
  if (name !== undefined) {
    if (!isText(name)) throw new HttpError(400, 'Tên không được để trống');
    u.name = name;
  }
  if (role !== undefined) {
    if (!ROLES.includes(role)) throw new HttpError(400, 'Vai trò không hợp lệ');
    if (u._id.equals(req.user._id) && role !== u.role) {
      throw new HttpError(400, 'Bạn không thể tự đổi vai trò của chính mình');
    }
    u.role = role;
  }
  if (password) u.password = password; // pre('save') sẽ tự băm bằng bcrypt
  await u.save();
  res.json(adminView(u));
});

// DELETE /api/admin/users/:id : xóa người dùng
exports.deleteUser = wrap(async (req, res) => {
  const u = await User.findById(req.params.id);
  if (!u) throw new HttpError(404, 'Không tìm thấy người dùng');
  if (u._id.equals(req.user._id)) throw new HttpError(400, 'Bạn không thể tự xóa tài khoản của mình');

  // KHI GHÉP CODE CẢ NHÓM: tại đây xóa thêm dữ liệu của user này ở các collection khác
  // (công thức, bình luận, bộ sưu tập...) để không bị dữ liệu mồ côi.
  await u.deleteOne();
  res.json({ message: 'Đã xóa người dùng' });
});
