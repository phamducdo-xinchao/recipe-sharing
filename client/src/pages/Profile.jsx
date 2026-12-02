import { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/UIContext.jsx';
import Avatar from '../components/Avatar.jsx';
import useTitle from '../useTitle.js';

// Trang cá nhân: user tự sửa tên và đổi mật khẩu
export default function Profile() {
  useTitle('Tài khoản của tôi');
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [name, setName] = useState(user.name);
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [nameError, setNameError] = useState('');
  const [pwError, setPwError] = useState('');

  async function saveName(e) {
    e.preventDefault();
    try {
      const data = await api.put('/users/me', { name });
      updateUser(data.user);
      setNameError('');
      toast.success('Đã cập nhật tên');
    } catch (err) {
      setNameError(err.message);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    if (pw.newPassword !== pw.confirm) return setPwError('Mật khẩu nhập lại không khớp');
    try {
      await api.put('/users/me/password', { currentPassword: pw.currentPassword, newPassword: pw.newPassword });
      setPw({ currentPassword: '', newPassword: '', confirm: '' });
      setPwError('');
      toast.success('Đã đổi mật khẩu');
    } catch (err) {
      setPwError(err.message);
    }
  }

  return (
    <>
      <div className="profile-head">
        <Avatar name={user.name} size={64} />
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.email} · {user.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}</p>
        </div>
      </div>
      <div className="account">
        <form className="form-card" onSubmit={saveName}>
          <h2>Thông tin cá nhân</h2>
          {nameError && <p className="alert" role="alert">{nameError}</p>}
          <label>Tên hiển thị<input required value={name} onChange={(e) => setName(e.target.value)} maxLength={50} /></label>
          <label>Email<input value={user.email} disabled /></label>
          <button className="btn btn-primary" type="submit">Lưu tên</button>
        </form>
        <form className="form-card" onSubmit={savePassword}>
          <h2>Đổi mật khẩu</h2>
          {pwError && <p className="alert" role="alert">{pwError}</p>}
          <label>Mật khẩu hiện tại<input type="password" required autoComplete="current-password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></label>
          <label>Mật khẩu mới (tối thiểu 6 ký tự)<input type="password" required minLength={6} autoComplete="new-password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></label>
          <label>Nhập lại mật khẩu mới<input type="password" required autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} /></label>
          <button className="btn btn-primary" type="submit">Đổi mật khẩu</button>
        </form>
      </div>
    </>
  );
}
