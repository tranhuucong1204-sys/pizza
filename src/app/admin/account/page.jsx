"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AccountList() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      if (Array.isArray(data)) {
        setUsers(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Bạn có chắc chắn muốn xóa tài khoản này?")) return;
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchUsers();
      } else {
        alert("Lỗi khi xóa tài khoản");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi server");
    }
  };

  // Tính năng tìm kiếm theo Tên, Email, SĐT hoặc ID
  const filteredUsers = users.filter((u) => {
    if (!searchTerm) return true;
    const lowerTerm = searchTerm.toLowerCase();
    const idMatch = u._id?.toLowerCase().includes(lowerTerm);
    const nameMatch = u.name?.toLowerCase().includes(lowerTerm);
    const emailMatch = u.email?.toLowerCase().includes(lowerTerm);
    const phoneMatch = u.phone?.toLowerCase().includes(lowerTerm);
    return idMatch || nameMatch || emailMatch || phoneMatch;
  });

  return (
    <div className="content">
      <div className="card shadow">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h4 className="card-title m-0">Quản lý Tài Khoản</h4>
            <Link className="btn btn-outline-dark" href="/admin/account/create">
              + Thêm tài khoản
            </Link>
          </div>
          
          <div className="mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Tìm kiếm theo Tên, Email, SĐT hoặc ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="table-responsive">
            <table className="table table-bordered align-middle table-hover">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Họ Tên</th>
                  <th>Số điện thoại</th>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      Không tìm thấy tài khoản nào
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td><small>{user._id}</small></td>
                      <td>{user.name}</td>
                      <td>{user.phone}</td>
                      <td>{user.email || "—"}</td>
                      <td>
                        {user.role === "admin" ? (
                          <span className="badge bg-danger">Admin</span>
                        ) : (
                          <span className="badge bg-primary">User</span>
                        )}
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <Link
                            href={`/admin/account/${user._id}/update`}
                            className="btn btn-warning btn-sm"
                          >
                            Sửa
                          </Link>
                          <button
                            onClick={() => handleDelete(user._id)}
                            className="btn btn-danger btn-sm"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
