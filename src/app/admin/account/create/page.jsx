"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateAccount() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Tạo tài khoản thành công!");
        router.push("/admin/account");
      } else {
        alert(data.error || "Lỗi khi tạo tài khoản");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi máy chủ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content">
      <div className="card shadow">
        <div className="card-body">
          <h4 className="card-title mb-4">Tạo Tài Khoản Mới</h4>
          <form onSubmit={handleSubmit}>
            <div className="row row-cols-1 row-cols-md-2">
              <div className="col mb-3">
                <label className="form-label">Họ và Tên</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nhập họ và tên"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="col mb-3">
                <label className="form-label">Vai Trò (Role)</label>
                <select
                  className="form-select"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="user">Người dùng (User)</option>
                  <option value="admin">Quản trị viên (Admin)</option>
                </select>
              </div>
            </div>

            <div className="row row-cols-1 row-cols-md-2">
              <div className="col mb-3">
                <label className="form-label">Số điện thoại</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Nhập số điện thoại"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="col mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Nhập email (Tùy chọn)"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Mật khẩu</label>
              <input
                type="text"
                className="form-control"
                placeholder="Nhập mật khẩu"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <small className="text-muted">Mật khẩu đang hiển thị dạng text để thao tác nội bộ dễ dàng.</small>
            </div>

            <div className="mb-4">
              <label className="form-label">Địa chỉ</label>
              <input
                type="text"
                className="form-control"
                placeholder="Nhập địa chỉ"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-dark" disabled={loading}>
              {loading ? "Đang tạo..." : "Lưu tài khoản"}
            </button>
            <Link href="/admin/account" className="btn btn-outline-secondary ms-2">
              Hủy
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
