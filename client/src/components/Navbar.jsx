import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from './Avatar.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // Lưu "đang mở ở trang nào": đổi trang thì menu tự đóng, không cần useEffect
  const [openAt, setOpenAt] = useState(null); // menu thu gọn trên điện thoại
  const [menuAt, setMenuAt] = useState(null); // menu người dùng
  const open = openAt === pathname;
  const menuOpen = menuAt === pathname;
  const setOpen = (v) => setOpenAt(v ? pathname : null);
  const setMenuOpen = (v) => setMenuAt(v ? pathname : null);
  const menuRef = useRef(null);

  // Bấm ra ngoài hoặc nhấn Esc thì đóng menu người dùng
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => !menuRef.current?.contains(e.target) && setMenuAt(null);
    const onKey = (e) => e.key === 'Escape' && setMenuAt(null);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">Góc Bếp</Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Mở menu">
          {open ? '✕' : '☰'}
        </button>
        <div className={`nav-collapse ${open ? 'open' : ''}`}>
          <nav className="nav-links" aria-label="Điều hướng chính">
            <NavLink to="/" end>Trang chủ</NavLink>
            {user && <NavLink to="/profile">Của tôi</NavLink>}
            {user?.role === 'admin' && <NavLink to="/admin">Quản trị</NavLink>}
          </nav>
          <div className="nav-actions">
            {user ? (
              <div className="user-menu" ref={menuRef}>
                <button className="user-btn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-haspopup="menu">
                  <Avatar name={user.name} size={32} />
                  <span className="user-name">{user.name}</span>
                  <span className="caret" aria-hidden="true">▼</span>
                </button>
                {menuOpen && (
                  <div className="dropdown" role="menu">
                    <div className="dropdown-head">
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                    </div>
                    <Link to="/profile" role="menuitem">Tài khoản của tôi</Link>
                    {user.role === 'admin' && <Link to="/admin" role="menuitem">Quản trị</Link>}
                    <button className="danger" role="menuitem" onClick={handleLogout}>Đăng xuất</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">Đăng nhập</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Đăng ký</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
