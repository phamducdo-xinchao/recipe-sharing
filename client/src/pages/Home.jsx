import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import useTitle from '../useTitle.js';

// Trang chủ tạm: sau này bạn làm phần công thức sẽ thay bằng danh sách công thức
export default function Home() {
  useTitle('');
  const { user } = useAuth();
  return (
    <div className="hero">
      <h1>Góc Bếp</h1>
      <p>Nơi chia sẻ công thức nấu ăn.</p>
      {user ? (
        <p>Xin chào <strong>{user.name}</strong> ({user.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}).</p>
      ) : (
        <p><Link to="/login" className="btn btn-primary">Đăng nhập</Link> <Link to="/register" className="btn btn-ghost">Đăng ký</Link></p>
      )}
    </div>
  );
}
