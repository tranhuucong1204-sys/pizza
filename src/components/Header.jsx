"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      localStorage.removeItem("user");
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
        router.push(`/?search=${encodeURIComponent(searchQuery.trim())}#menu`);
    } else {
        router.push("/");
    }
  };

  return (
    <header className="navbar py-2 shadow-sm sticky-top bg-white border-bottom">
      <div className="container position-relative d-flex justify-content-between align-items-center flex-nowrap py-1">
        {/* LOGO */}
        <a href="/" className="logo text-decoration-none h3 mb-0 fw-bold text-danger">
            Bbang<span className="text-dark">.</span>
        </a>
        
        {/* NAVBAR LINKS (CENTERED) */}
        <nav className="d-none d-lg-block position-absolute start-50 translate-middle-x">
          <ul className="nav-links d-flex list-unstyled gap-4 mb-0">
            <li><a href="/" className="nav-link-custom fw-semibold text-dark text-decoration-none transition-all">Trang chủ</a></li>
            <li><a href="/#introduce" className="nav-link-custom fw-semibold text-dark text-decoration-none transition-all">Giới thiệu</a></li>
            <li><a href="/#menu" className="nav-link-custom fw-semibold text-dark text-decoration-none transition-all">Thực đơn</a></li>
          </ul>
        </nav>

        {/* RIGHT ACTIONS: SEARCH BAR + USER/CART */}
        <div className="d-flex align-items-center gap-3 ms-auto">
          {/* SEARCH BAR */}
          <form className="search-form d-none d-md-block" style={{ width: '220px' }} onSubmit={handleSearch}>
              <div className="input-group input-group-sm bg-light rounded-pill overflow-hidden border px-2 transition-all shadow-sm" style={{borderColor: '#e0e0e0'}}>
                  <input 
                      type="text" 
                      className="form-control border-0 bg-transparent shadow-none" 
                      placeholder="Tìm món ngon..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{ fontSize: '13px', height: '36px' }}
                  />
                  <button 
                    type="submit" 
                    className="btn border-0 py-0 text-muted"
                    style={{ background: 'transparent' }}
                  >
                    🔍
                  </button>
              </div>
          </form>

          {/* USER & CART ACTIONS */}
          <div className="nav-actions d-flex align-items-center gap-3">
            {user ? (
              <div className="dropdown">
                <button 
                  className="btn btn-link text-decoration-none text-dark fw-bold p-0 dropdown-toggle d-flex align-items-center hide-caret border-0 shadow-none transition-all hover-scale" 
                  type="button" 
                  id="userDropdown" 
                  data-bs-toggle="dropdown" 
                >
                  <div className="user-avatar-mini" style={{width: '36px', height: '36px', borderRadius: '50%', background: '#dc3545', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px'}}>
                      {user.name.charAt(0).toUpperCase()}
                  </div>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-3 rounded-4" aria-labelledby="userDropdown">
                  <li className="px-3 py-2 border-bottom small text-muted">Xin chào, <span className="fw-bold text-dark">{user.name}</span></li>
                  <li><a className="dropdown-item py-2 small fw-medium" href="/profile">👤 Tài khoản của tôi</a></li>
                  {user.role === 'admin' && <li><a className="dropdown-item py-2 small fw-medium text-primary" href="/admin">⚙️ Quản trị hệ thống</a></li>}
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li><button className="dropdown-item py-2 small text-danger fw-bold" onClick={handleLogout}>🚪 Đăng xuất</button></li>
                </ul>
              </div>
            ) : (
              <a href="/login" className="btn btn-outline-dark rounded-pill fw-bold shadow-sm transition-all hover-scale d-none d-sm-inline-block" style={{ fontSize: '13px', padding: '8px 20px' }}>Đăng nhập</a>
            )}
            
            <a href="/cart" className="cart-icon-btn d-flex align-items-center justify-content-center text-decoration-none text-dark rounded-circle bg-light border transition-all hover-scale shadow-sm" style={{width: '40px', height: '40px', fontSize: '18px', borderColor: '#e0e0e0'}}>
              🛒
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
