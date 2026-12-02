// Chạy: npm run seed  — tạo tài khoản mẫu để thử (chỉ xóa collection User)
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await User.deleteMany();
  await User.create([
    { name: 'Quản trị viên', email: 'admin@example.com', password: 'admin123', role: 'admin' },
    { name: 'Lan Anh', email: 'lan@example.com', password: '123456' },
    { name: 'Minh Quân', email: 'minh@example.com', password: '123456' },
  ]);
  console.log('Đã tạo: admin@example.com / admin123, lan@example.com / 123456, minh@example.com / 123456');
  await mongoose.disconnect();
})();
