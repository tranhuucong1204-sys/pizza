"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password })
      });

      const data = await res.json();
      if (res.ok) {
        // Lưu thông tin user vào localStorage để hiển thị UI
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect theo role (Server đã set cookie rồi)
        if (data.user.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/");
        }
      } else {
        setError(data.error || "Số điện thoại hoặc mật khẩu không đúng.");
      }
    } catch (err) {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container mt-5 pt-5 d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="col-md-6 col-lg-4">
        <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
          <div className="card-body p-4 p-lg-5">
            <h2 className="text-center mb-4 fw-bold">Đăng nhập</h2>
            
            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label htmlFor="phone" className="form-label small fw-bold text-muted text-uppercase">Số điện thoại</label>
                <input
                  type="text"
                  className="form-control form-control-lg bg-light border-0 rounded-3"
                  id="phone"
                  placeholder="0xxx xxx xxx"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label htmlFor="password" title="Mật khẩu" className="form-label small fw-bold text-muted text-uppercase">Mật khẩu</label>
                <input
                  type="password"
                  className="form-control form-control-lg bg-light border-0 rounded-3"
                  id="password"
                  placeholder="Nhập mật khẩu"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-danger btn-lg w-100 fw-bold shadow-sm py-3" disabled={loading}>
                {loading ? "ĐANG KIỂM TRA..." : "ĐĂNG NHẬP"}
              </button>
            </form>
            
            <p className="text-center mt-4 text-muted small">
              Chưa có tài khoản? <a href="/register" className="text-danger fw-bold text-decoration-none">Đăng ký ngay</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}