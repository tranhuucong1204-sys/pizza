"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return setError("Mật khẩu xác nhận không khớp!");
    }
    
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          password: formData.password
        })
      });

      const data = await res.json();
      if (res.ok) {
        alert("Đăng ký thành công! Hãy đăng nhập.");
        router.push("/login");
      } else {
        setError(data.error || "Đăng ký không thành công.");
      }
    } catch (err) {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container mt-5 pt-5 d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="col-md-6 col-lg-5">
        <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
          <div className="card-body p-4 p-lg-5">
            <h2 className="text-center mb-4 fw-bold">Đăng ký tài khoản</h2>
            
            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form onSubmit={handleRegister}>
              <div className="mb-3">
                <label htmlFor="fullname" className="form-label small fw-bold text-muted text-uppercase">Họ và tên</label>
                <input
                  type="text"
                  className="form-control form-control-lg bg-light border-0 rounded-3"
                  id="fullname"
                  placeholder="Họ tên của bạn"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="phone" className="form-label small fw-bold text-muted text-uppercase">Số điện thoại</label>
                <input
                  type="text"
                  className="form-control form-control-lg bg-light border-0 rounded-3"
                  id="phone"
                  placeholder="0xxx xxx xxx"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="password" title="Mật khẩu" className="form-label small fw-bold text-muted text-uppercase">Mật khẩu</label>
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0 rounded-3"
                  id="password"
                  placeholder="Mật khẩu bảo mật"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label htmlFor="confirmPassword" title="Xác nhận mật khẩu" className="form-label small fw-bold text-muted text-uppercase">Xác nhận mật khẩu</label>
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0 rounded-3"
                  id="confirmPassword"
                  placeholder="Nhập lại mật khẩu"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                />
              </div>
              <button type="submit" className="btn btn-danger btn-lg w-100 fw-bold shadow-sm py-3" disabled={loading}>
                {loading ? "ĐANG XỬ LÝ..." : "ĐĂNG KÝ NGAY"}
              </button>
            </form>
            
            <p className="text-center mt-4 text-muted small">
              Đã có tài khoản? <a href="/login" className="text-danger fw-bold text-decoration-none">Đăng nhập ngay</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}