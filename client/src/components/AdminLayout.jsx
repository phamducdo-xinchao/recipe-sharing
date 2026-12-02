import { NavLink, Outlet } from 'react-router-dom';
import useTitle from '../useTitle.js';

// Khung chung cho khu vực quản trị: menu bên trái + nội dung bên phải (Outlet).
// Các bạn khác muốn thêm trang quản trị (ví dụ báo cáo) chỉ cần thêm một NavLink và một Route con.
export default function AdminLayout() {
  useTitle('Quản trị');
  return (
    <div className="admin-layout">
      <aside className="admin-side">
        <h2>Quản trị</h2>
        <nav aria-label="Menu quản trị">
          <NavLink to="/admin/users">Quản lý người dùng</NavLink>
        </nav>
      </aside>
      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
}
