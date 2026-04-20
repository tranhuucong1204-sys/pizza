"use client";

import { useState, useEffect } from "react";

export default function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (Array.isArray(data)) {
        setOrders(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (id, status) => {
    if (!confirm("Bạn có chắc chắn muốn cập nhật trạng thái đơn hàng này?")) return;
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        fetchOrders(); // Tải lại danh sách
      } else {
        alert("Lỗi khi cập nhật trạng thái");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi server");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="badge bg-warning text-dark">Chờ xác nhận</span>;
      case "shipped":
        return <span className="badge bg-info text-dark">Chờ giao</span>;
      case "delivered":
        return <span className="badge bg-success">Hoàn thành</span>;
      case "cancelled":
        return <span className="badge bg-danger">Đã hủy</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  const formatDate = (dateString) => {
    const d = new Date(dateString);
    return `${d.toLocaleDateString("vi-VN")} - ${d.toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit' })}`;
  };

  return (
    <main className="container-fluid mt-5 pt-5">
      <h3 className="text-center mb-4">Danh sách đơn hàng</h3>
      <div className="table-responsive">
        <table className="table table-bordered align-middle table-hover">
          <thead className="table-dark">
            <tr>
              <th>Mã đơn</th>
              <th>Bàn/Khách</th>
              <th>Sản phẩm</th>
              <th>Tổng tiền</th>
              <th>Thời gian gọi</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  Không có đơn hàng nào
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td>#{order.orderId}</td>
                  <td>{order.tableName ? order.tableName : "Khách mang đi"} <br/> <small>{order.customerPhone}</small></td>
                  <td>
                    {order.items?.map((item, idx) => (
                      <div key={idx}>
                        {item.name} x{item.quantity}
                      </div>
                    ))}
                  </td>
                  <td>{order.totalAmount?.toLocaleString()}đ</td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{getStatusBadge(order.status)}</td>
                  <td>
                    <div className="d-flex gap-2 flex-wrap">
                      {order.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(order._id, "shipped")}
                            className="btn btn-info btn-sm"
                          >
                            Chờ giao
                          </button>
                          <button
                            onClick={() => updateStatus(order._id, "cancelled")}
                            className="btn btn-danger btn-sm"
                          >
                            Hủy
                          </button>
                        </>
                      )}
                      {order.status === "shipped" && (
                        <button
                          onClick={() => updateStatus(order._id, "delivered")}
                          className="btn btn-success btn-sm"
                        >
                          Hoàn thành
                        </button>
                      )}
                      {(order.status === "delivered" || order.status === "cancelled") && (
                        <button className="btn btn-secondary btn-sm" disabled>
                          Đã xong
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}