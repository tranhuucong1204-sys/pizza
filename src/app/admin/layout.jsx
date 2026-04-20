"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      // Xóa localStorage
      localStorage.removeItem("user");
      // Về trang login
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
      {/* Sidebar Cố định */}
      <div 
        className="sidebar bg-dark text-white p-4 shadow-lg flex-shrink-0" 
        style={{ width: "260px", height: "100vh", position: "sticky", top: 0 }}
      >
        <h3 className="text-center mb-5 fw-bold" style={{ letterSpacing: "1px", fontFamily: "Playfair Display, serif" }}>
          Pizza Ngon<br />
          <span style={{ color: "#e74c3c", fontSize: "16px", textTransform: "uppercase" }}>Admin Panel</span>
        </h3>
        
        <ul className="nav flex-column gap-2" style={{ fontFamily: "Lato, sans-serif" }}>
          <li className="nav-item">
            <Link href="/admin" className="nav-link text-white rounded px-3 py-2 admin-menu-link">
              Tổng quan
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/admin/account" className="nav-link text-white rounded px-3 py-2 admin-menu-link">
              Quản lý Tài khoản
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/admin/product" className="nav-link text-white rounded px-3 py-2 admin-menu-link">
              Quản lý Sản phẩm
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/admin/order" className="nav-link text-white rounded px-3 py-2 admin-menu-link">
              Quản lý Đơn hàng
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/admin/table" className="nav-link text-white rounded px-3 py-2 admin-menu-link">
              Quản lý Bàn
            </Link>
          </li>
          
          <li className="nav-item mt-5 border-top border-secondary pt-3">
            <button
              onClick={handleLogout}
              className="nav-link px-3 py-2 fw-bold border-0 bg-transparent w-100 text-start"
              style={{ color: "#e74c3c", cursor: "pointer" }}
            >
              🚪 Đăng xuất
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow-1 p-4 p-md-5 overflow-auto" style={{ maxHeight: "100vh" }}>
        {children}
      </div>
    </div>
  );
}