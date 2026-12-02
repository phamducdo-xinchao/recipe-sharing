import { Link } from 'react-router-dom';
import useTitle from '../useTitle.js';

export default function NotFound() {
  useTitle('Không tìm thấy trang');
  return (
    <div className="hero">
      <h1>404</h1>
      <p>Đường dẫn bạn tìm không tồn tại.</p>
      <Link to="/" className="btn btn-primary">Về trang chủ</Link>
    </div>
  );
}
