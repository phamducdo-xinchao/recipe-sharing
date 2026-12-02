import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import PasswordInput from '../components/PasswordInput.jsx';
import useTitle from '../useTitle.js';

export default function Register() {
  useTitle('Đăng ký');
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Mật khẩu nhập lại không khớp');
    setError('');
    setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Tạo tài khoản"
      subtitle="Chỉ mất một phút để bắt đầu chia sẻ công thức."
      onSubmit={handleSubmit}
      side={{ heading: 'Gia nhập cộng đồng nấu ăn', text: 'Chia sẻ bí quyết của bạn và học thêm món mới mỗi ngày.' }}
    >
      {error && <p className="alert" role="alert">{error}</p>}
      <label>Tên hiển thị
        <input required maxLength={50} autoComplete="name" placeholder="Ví dụ: Lan Anh" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </label>
      <label>Email
        <input type="email" required autoComplete="email" placeholder="tenban@gmail.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </label>
      <label>Mật khẩu
        <PasswordInput required minLength={6} autoComplete="new-password" placeholder="Tối thiểu 6 ký tự" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      </label>
      <label>Nhập lại mật khẩu
        <PasswordInput required autoComplete="new-password" placeholder="Nhập lại mật khẩu" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
      </label>
      <button className="btn btn-primary" disabled={busy}>{busy ? 'Đang tạo...' : 'Tạo tài khoản'}</button>
      <p className="auth-alt">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
    </AuthLayout>
  );
}
