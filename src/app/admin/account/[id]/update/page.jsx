"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function UpdateAccount() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (id) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    try {
      const res = await fetch(`/api/users/${id}`);
      const data = await res.json();
      if (res.ok) {
        setFormData({
          name: data.name || "",
          phone: data.phone || "",
          email: data.email || "",
          password: "", // Ẩn mật khẩu, chỉ điền khi muốn đổi
          address: data.address || "",
          role: data.role || "user",
        });
      } else {
        alert(data.error || "Không tìm thấy tài khoản");
        router.push("/admin/account");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi máy chủ khi tải dữ liệu");
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Cập nhật tài khoản thành công!");
        router.push("/admin/account");
      } else {
        alert(data.error || "Lỗi khi cập nhật tài khoản");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi máy chủ");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="content text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="card shadow">
        <div className="card-body">
          <h4 className="card-title mb-4">Cập Nhật Tài Khoản</h4>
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
              <label className="form-label">Mật khẩu mới (Để trống nếu không muốn đổi)</label>
              <input
                type="text"
                className="form-control"
                placeholder="Nhập mật khẩu mới"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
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
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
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
