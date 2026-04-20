export default function StaffLayout({ children }) {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="index.html">Susan Coffee / POS</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <a className="nav-link active" href="pos.html">Tạo đơn mới</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="pos-order.html">Quản lý đơn</a>
              </li>
            </ul>
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="profile.html">Xin chào, Cường</a>
              </li>
              <li className="nav-item"><a className="nav-link" href="#">Đăng xuất</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {children}
    </>
  );
}