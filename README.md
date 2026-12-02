# Góc Bếp - Web chia sẻ công thức nấu ăn

Bài tập lớn cuối kỳ. Ứng dụng web fullstack: **React (Vite, React Router) + Express + MongoDB (Mongoose)**.

> File này hiện mới có **Phần A (Auth và quản lý User)**. Các bạn khác bổ sung phần của mình.

## Phân công

| Module | Thành viên | Nội dung |
|--------|-----------|----------|
| A. Auth và quản lý User | _Đỗ_ | Đăng ký, đăng nhập, trang cá nhân, phân quyền, trang admin quản lý user |
| B. Core công thức | _Phong_ | |
| C. Tương tác và bình luận | _Dũng_ | |
| D. Tìm kiếm và bộ sưu tập | _Quân_ | |

## Phần A: đối chiếu yêu cầu của thầy

| # | Yêu cầu | Nơi thực hiện trong phần A |
|---|---------|----------------------------|
| 1 | React, Vite, React Router, responsive | `client/src/App.jsx` (route, route con của admin), `client/src/pages/` (Home, Login, Register, Profile, AdminUsers, NotFound), `client/src/index.css` |
| 2 | Context cho đăng nhập | `client/src/context/AuthContext.jsx`; `ProtectedRoute.jsx` chặn trang theo đăng nhập và vai trò |
| 3 | REST API đúng method, mã trạng thái, middleware lỗi | `server/src/routes`, `server/src/middleware/error.js` (200, 201, 400, 401, 403, 404, 409) |
| 4 | MongoDB, Mongoose | `server/src/models/User.js` (collection `users`) |
| 5 | Git, README, không lộ `.env` | `.gitignore` loại `.env`; chỉ commit `.env.example` |
| 6 | Nâng cao: JWT, bcrypt, phân quyền | JWT: `middleware/auth.js`; bcrypt: `models/User.js`; phân quyền: `requireRole('admin')` |

### CRUD của phần A (đối tượng: User)

| Thao tác | Ai làm | API | Giao diện |
|----------|--------|-----|-----------|
| Thêm | Khách tự đăng ký | `POST /api/auth/register` | `/register` |
| Thêm | Admin tạo tài khoản | `POST /api/admin/users` | `/admin/users` |
| Xem | Mọi người dùng xem mình | `GET /api/auth/me` | `/profile` |
| Xem | Admin xem danh sách | `GET /api/admin/users` | `/admin/users` |
| Sửa | User tự sửa tên | `PUT /api/users/me` | `/profile` |
| Sửa | User đổi mật khẩu | `PUT /api/users/me/password` | `/profile` |
| Sửa | Admin sửa tên, vai trò, đặt lại mật khẩu | `PUT /api/admin/users/:id` | `/admin/users` |
| Xóa | Admin xóa user | `DELETE /api/admin/users/:id` | `/admin/users` |
| Đăng nhập | | `POST /api/auth/login` | `/login` |

Quy tắc bảo mật đã làm: mật khẩu băm bcrypt và không bao giờ trả ra API; đăng ký không nhận `role` từ client; admin không tự xóa hoặc tự hạ quyền mình; giới hạn số lần đăng nhập, đăng ký (chống dò mật khẩu).

## Cách các phần khác dùng lại Auth

```js
const { protect, requireRole } = require('../middleware/auth');
router.post('/', protect, ctrl.create);                       // cần đăng nhập, user hiện tại ở req.user
router.delete('/:id', protect, requireRole('admin'), ctrl.remove); // chỉ admin
```

Client: `const { user } = useAuth();` và bọc trang bằng `<ProtectedRoute>`.

## Chạy trên máy

Cần Node.js 18 trở lên và MongoDB (cài trên máy, hoặc cluster miễn phí trên MongoDB Atlas).

```bash
# 1. Server
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env, rồi sửa JWT_SECRET (và MONGODB_URI nếu dùng Atlas)
npm run seed                # tạo tài khoản mẫu
npm run dev                 # http://localhost:5000

# 2. Client (mở terminal khác)
cd client
npm install
npm run dev                 # http://localhost:5173
```

Tài khoản mẫu: `admin@example.com / admin123` (admin), `lan@example.com / 123456` (user).

Kiểm thử tự động của server (không cần MongoDB): `cd server && npm test`.
