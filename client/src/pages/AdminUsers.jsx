import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext.jsx';
import { useConfirm, useToast } from '../context/UIContext.jsx';
import useTitle from '../useTitle.js';

const ROLE_LABEL = { user: 'Người dùng', admin: 'Quản trị' };
const EMPTY_FORM = { name: '', email: '', password: '', role: 'user' };

// Quản lý người dùng (admin): xem danh sách, thêm, sửa, xóa
export default function AdminUsers() {
  useTitle('Quản lý người dùng');
  const { user: me } = useAuth();
  const toast = useToast();
  const confirm = useConfirm();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null); // người dùng đang sửa
  const [edit, setEdit] = useState({ name: '', role: 'user', password: '' });

  useEffect(() => {
    api.get('/admin/users')
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function addUser(e) {
    e.preventDefault();
    try {
      const u = await api.post('/admin/users', form);
      setUsers([u, ...users]);
      setForm(EMPTY_FORM);
      setError('');
      toast.success('Đã thêm người dùng');
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(u) {
    setEditId(u.id);
    setEdit({ name: u.name, role: u.role, password: '' });
  }

  async function saveEdit(id) {
    try {
      const body = { name: edit.name, role: edit.role };
      if (edit.password) body.password = edit.password;
      const u = await api.put(`/admin/users/${id}`, body);
      setUsers(users.map((x) => (x.id === id ? u : x)));
      setEditId(null);
      setError('');
      toast.success('Đã cập nhật người dùng');
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeUser(u) {
    const ok = await confirm({ title: `Xóa ${u.name}?`, message: 'Hành động này không thể hoàn tác.', okText: 'Xóa' });
    if (!ok) return;
    try {
      await api.del(`/admin/users/${u.id}`);
      setUsers(users.filter((x) => x.id !== u.id));
      setError('');
      toast.success('Đã xóa người dùng');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h1>Quản lý người dùng</h1>
      {error && <p className="alert" role="alert">{error}</p>}

      <form className="admin-form" onSubmit={addUser}>
        <input required placeholder="Tên" maxLength={50} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required placeholder="Mật khẩu (≥ 6 ký tự)" type="password" minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="user">Người dùng</option>
          <option value="admin">Quản trị</option>
        </select>
        <button className="btn btn-primary" type="submit">Thêm</button>
      </form>

      {loading ? (
        <p className="state">Đang tải...</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Tên</th><th>Email</th><th>Vai trò</th><th>Ngày tạo</th><th></th></tr>
            </thead>
            <tbody>
              {users.map((u) =>
                editId === u.id ? (
                  <tr key={u.id}>
                    <td><input value={edit.name} maxLength={50} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></td>
                    <td>{u.email}</td>
                    <td>
                      <select value={edit.role} disabled={u.id === me.id} onChange={(e) => setEdit({ ...edit, role: e.target.value })}>
                        <option value="user">Người dùng</option>
                        <option value="admin">Quản trị</option>
                      </select>
                    </td>
                    <td>
                      <input type="password" placeholder="Mật khẩu mới (bỏ trống nếu giữ)" value={edit.password} onChange={(e) => setEdit({ ...edit, password: e.target.value })} />
                    </td>
                    <td className="row-actions">
                      <button className="link-btn" onClick={() => saveEdit(u.id)}>Lưu</button>
                      <button className="link-btn" onClick={() => setEditId(null)}>Hủy</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={u.id}>
                    <td>{u.name}{u.id === me.id && <span className="badge">Bạn</span>}</td>
                    <td>{u.email}</td>
                    <td>{ROLE_LABEL[u.role]}</td>
                    <td>{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                    <td className="row-actions">
                      <button className="link-btn" onClick={() => startEdit(u)}>Sửa</button>
                      {u.id !== me.id && <button className="link-btn danger" onClick={() => removeUser(u)}>Xóa</button>}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
