"use client"

import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "",
    phone: "",
    address: "",
    email: ""
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", address: "" });
  const [updateLoading, setUpdateLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    if (storedUser && storedUser.phone) {
      setUser(prev => ({ ...prev, ...storedUser }));
      setEditForm({ name: storedUser.name || "", address: storedUser.address || "" });
      fetchOrders(storedUser.phone);
    } else {
      // Nếu chưa đăng nhập, chuyển hướng về login
      window.location.href = "/login";
    }
  }, []);

  const handleEditClick = () => {
    setIsEditing(true);
    setEditForm({ name: user.name || "", address: user.address || "" });
    setMessage({ text: "", type: "" });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setMessage({ text: "", type: "" });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const res = await fetch("/api/users/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: user.phone,
          name: editForm.name,
          address: editForm.address
        })
      });

      const data = await res.json();
      if (res.ok) {
        const updatedUser = { ...user, ...data.user };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser)); // update auth
        setIsEditing(false);
        setMessage({ text: "Cập nhật thành công!", type: "success" });
        setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      } else {
        setMessage({ text: data.error || "Có lỗi xảy ra", type: "danger" });
      }
    } catch (err) {
      console.error("Update error:", err);
      setMessage({ text: "Lỗi kết nối", type: "danger" });
    } finally {
      setUpdateLoading(false);
    }
  };

  const fetchOrders = async (phone) => {
    try {
      const res = await fetch(`/api/orders?phone=${phone}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error("Fetch orders error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: <span className="badge bg-warning text-dark">Chờ xử lý</span>,
      confirmed: <span className="badge bg-info">Đã xác nhận</span>,
      shipped: <span className="badge bg-primary">Đang giao</span>,
      delivered: <span className="badge bg-success">Đã giao</span>,
      cancelled: <span className="badge bg-danger">Đã hủy</span>
    };
    return badges[status] || <span className="badge bg-secondary">{status}</span>;
  };

  return (
    <main className="container mt-5 pt-5 pb-5">
      <h1 className="text-center mb-5 fw-bold">Hồ sơ cá nhân</h1>
      
      <div className="row g-4">
        {/* Thông tin cá nhân */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4 text-center">
              <div className="avatar-circle mx-auto mb-3" style={{ width: '80px', height: '80px', backgroundColor: '#8b0000', color: '#fff', fontSize: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {user.name ? user.name.charAt(0).toUpperCase() : "?"}
              </div>
              <h4 className="fw-bold mb-1">{user.name || "Khách hàng"}</h4>
              <p className="text-muted small mb-4">{user.phone || "Chưa cập nhật SĐT"}</p>
              
              <hr />
              
              <div className="text-start mt-4">
                {message.text && (
                  <div className={`alert alert-${message.type} py-2 small`} role="alert">
                    {message.text}
                  </div>
                )}
                
                {isEditing ? (
                  <form onSubmit={handleUpdateProfile}>
                    <div className="mb-3">
                      <label className="small text-muted d-block">Họ và tên</label>
                      <input 
                        type="text" 
                        className="form-control form-control-sm" 
                        value={editForm.name}
                        onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="small text-muted d-block">Số điện thoại</label>
                      <input 
                        type="text" 
                        className="form-control form-control-sm bg-light text-muted" 
                        value={user.phone}
                        disabled
                      />
                      <small style={{fontSize: '11px'}} className="text-muted d-block mt-1">Không thể thay đổi SĐT đăng nhập</small>
                    </div>
                    <div className="mb-3">
                      <label className="small text-muted d-block">Địa chỉ mặc định</label>
                      <textarea 
                        className="form-control form-control-sm" 
                        rows="2"
                        value={editForm.address}
                        onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                      ></textarea>
                    </div>
                    
                    <div className="d-flex gap-2 mt-4">
                      <button type="button" className="btn btn-light btn-sm w-50" onClick={handleCancelEdit} disabled={updateLoading}>Hủy</button>
                      <button type="submit" className="btn btn-dark btn-sm w-50" disabled={updateLoading}>
                        {updateLoading ? "Đang lưu..." : "Lưu thay đổi"}
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="mb-3">
                      <label className="small text-muted d-block">Họ và tên</label>
                      <span className="fw-bold">{user.name || "---"}</span>
                    </div>
                    <div className="mb-3">
                      <label className="small text-muted d-block">Số điện thoại</label>
                      <span className="fw-bold">{user.phone || "---"}</span>
                    </div>
                    <div className="mb-3">
                      <label className="small text-muted d-block">Địa chỉ mặc định</label>
                      <span className="fw-bold">{user.address || "---"}</span>
                    </div>
                    
                    <button type="button" className="btn btn-outline-dark btn-sm w-100 mt-3" onClick={handleEditClick}>Sửa thông tin</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Lịch sử đơn hàng */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">Lịch sử đơn hàng</h4>
              
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-dark" role="status"></div>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted">Bạn chưa có đơn hàng nào.</p>
                  <a href="/" className="btn btn-dark btn-sm">Mua sắm ngay</a>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Mã đơn</th>
                        <th>Ngày đặt</th>
                        <th>Sản phẩm</th>
                        <th>Tổng tiền</th>
                        <th>Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order._id}>
                          <td className="fw-bold text-danger">{order.orderId}</td>
                          <td>{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                          <td style={{ maxWidth: '200px' }} className="text-truncate">
                            {order.items.map(i => `${i.name} x${i.quantity}`).join(", ")}
                          </td>
                          <td className="fw-bold">{order.totalAmount.toLocaleString('vi-VN')}đ</td>
                          <td>{getStatusBadge(order.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}