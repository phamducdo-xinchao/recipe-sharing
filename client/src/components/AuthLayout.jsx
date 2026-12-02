// Khung chung cho trang đăng nhập và đăng ký: bên trái giới thiệu, bên phải là form
export default function AuthLayout({ title, subtitle, side, onSubmit, children }) {
  return (
    <div className="auth">
      <aside className="auth-side">
        <h2>{side.heading}</h2>
        <p>{side.text}</p>
      </aside>
      <form className="auth-form" onSubmit={onSubmit}>
        <div>
          <h1>{title}</h1>
          <p className="sub">{subtitle}</p>
        </div>
        {children}
      </form>
    </div>
  );
}
