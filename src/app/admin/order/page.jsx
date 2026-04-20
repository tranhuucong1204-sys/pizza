"use client";

import { useState, useEffect, useCallback } from "react";

const STATUS_CONFIG = {
  pending:   { label: "Chờ xác nhận", badge: "bg-warning text-dark", next: "confirmed" },
  confirmed: { label: "Đã xác nhận",  badge: "bg-info text-dark",    next: "shipped" },
  shipped:   { label: "Đang giao",    badge: "bg-primary",            next: "delivered" },
  delivered: { label: "Hoàn thành",   badge: "bg-success",            next: null },
  cancelled: { label: "Đã huỷ",      badge: "bg-secondary",          next: null },
};

const PAYMENT_CONFIG = {
  unpaid: { label: "Chưa thanh toán", badge: "bg-danger" },
  paid:   { label: "Đã thanh toán",   badge: "bg-success" },
};

const ORDER_TYPE_CONFIG = {
  delivery: "🛵 Giao hàng",
  dine_in:  "🍽️ Tại quán",
};

export default function AdminOrderPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updating, setUpdating] = useState(null);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (Array.isArray(data)) setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateOrderField = async (orderId, fields) => {
    setUpdating(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (res.ok) {
        await fetchOrders();
        // Cập nhật lại modal nếu đang mở
        if (selectedOrder?._id === orderId) {
          const updated = await res.json();
          setSelectedOrder((prev) => ({ ...prev, ...fields }));
        }
      } else {
        alert("Lỗi khi cập nhật!");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  const advanceStatus = (order) => {
    const next = STATUS_CONFIG[order.status]?.next;
    if (!next) return;
    updateOrderField(order._id, { status: next });
  };

  const filteredOrders = orders.filter((o) => {
    const matchStatus = filterStatus === "all" || o.status === filterStatus;
    const term = searchTerm.toLowerCase();
    const matchSearch =
      !term ||
      o.orderId?.toLowerCase().includes(term) ||
      o.customerName?.toLowerCase().includes(term) ||
      o.customerPhone?.includes(term);
    return matchStatus && matchSearch;
  });

  const countByStatus = (status) => orders.filter((o) => o.status === status).length;

  return (
    <div className="content">
      {/* Header Stats */}
      <div className="row g-3 mb-4">
        {[
          { key: "pending",   icon: "⏳", color: "#f0ad4e" },
          { key: "confirmed", icon: "✅", color: "#5bc0de" },
          { key: "shipped",   icon: "🛵", color: "#337ab7" },
          { key: "delivered", icon: "🎉", color: "#5cb85c" },
          { key: "cancelled", icon: "❌", color: "#777" },
        ].map(({ key, icon, color }) => (
          <div className="col" key={key}>
            <div
              className="card text-center shadow-sm"
              style={{ borderTop: `4px solid ${color}`, cursor: "pointer" }}
              onClick={() => setFilterStatus(filterStatus === key ? "all" : key)}
            >
              <div className="card-body py-2">
                <div style={{ fontSize: "22px" }}>{icon}</div>
                <div className="fw-bold" style={{ color }}>{countByStatus(key)}</div>
                <small className="text-muted">{STATUS_CONFIG[key].label}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div className="card shadow">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h4 className="card-title m-0">📋 Quản lý Đơn hàng</h4>
            <small className="text-muted">Tổng: {orders.length} đơn</small>
          </div>

          {/* Filters */}
          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Tìm theo mã đơn, tên, SĐT..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">Tất cả trạng thái</option>
                {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                  <option key={key} value={key}>{cfg.label}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-outline-secondary w-100" onClick={fetchOrders}>
                🔄 Làm mới
              </button>
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-dark" />
              <p className="mt-2 text-muted">Đang tải đơn hàng...</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered align-middle table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Loại</th>
                    <th>Tổng tiền</th>
                    <th>Thanh toán</th>
                    <th>Trạng thái</th>
                    <th>Thời gian</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-4 text-muted">
                        Không có đơn hàng nào
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => {
                      const statusCfg = STATUS_CONFIG[order.status] || {};
                      const paymentCfg = PAYMENT_CONFIG[order.paymentStatus] || {};
                      const isUpdating = updating === order._id;
                      return (
                        <tr key={order._id} style={isUpdating ? { opacity: 0.6 } : {}}>
                          <td>
                            <span className="fw-bold text-dark">#{order.orderId}</span>
                          </td>
                          <td>
                            <div className="fw-semibold">{order.customerName}</div>
                            <small className="text-muted">{order.customerPhone}</small>
                          </td>
                          <td>
                            <small>{ORDER_TYPE_CONFIG[order.orderType] || order.orderType}</small>
                            {order.tableName && (
                              <div><small className="text-muted">{order.tableName}</small></div>
                            )}
                          </td>
                          <td className="fw-bold text-danger">
                            {order.totalAmount?.toLocaleString("vi-VN")}đ
                          </td>
                          <td>
                            <span
                              className={`badge ${paymentCfg.badge}`}
                              style={{ cursor: order.paymentStatus === "unpaid" ? "pointer" : "default" }}
                              title={order.paymentStatus === "unpaid" ? "Bấm để đánh dấu đã thanh toán" : ""}
                              onClick={() => {
                                if (order.paymentStatus === "unpaid") {
                                  if (confirm("Đánh dấu đơn này là Đã thanh toán?")) {
                                    updateOrderField(order._id, { paymentStatus: "paid" });
                                  }
                                }
                              }}
                            >
                              {paymentCfg.label}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${statusCfg.badge}`}>
                              {statusCfg.label}
                            </span>
                          </td>
                          <td>
                            <small className="text-muted">
                              {new Date(order.createdAt).toLocaleString("vi-VN")}
                            </small>
                          </td>
                          <td>
                            <div className="d-flex gap-1 flex-wrap">
                              <button
                                className="btn btn-outline-dark btn-sm"
                                onClick={() => setSelectedOrder(order)}
                              >
                                Chi tiết
                              </button>
                              {statusCfg.next && (
                                <button
                                  className="btn btn-primary btn-sm"
                                  disabled={isUpdating}
                                  onClick={() => advanceStatus(order)}
                                >
                                  {isUpdating ? "..." : `→ ${STATUS_CONFIG[statusCfg.next]?.label}`}
                                </button>
                              )}
                              {order.status !== "cancelled" && order.status !== "delivered" && (
                                <button
                                  className="btn btn-danger btn-sm"
                                  disabled={isUpdating}
                                  onClick={() => {
                                    if (confirm("Huỷ đơn hàng này?")) {
                                      updateOrderField(order._id, { status: "cancelled" });
                                    }
                                  }}
                                >
                                  Huỷ
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedOrder && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedOrder(null); }}
        >
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header bg-dark text-white">
                <h5 className="modal-title">
                  📄 Chi tiết đơn #{selectedOrder.orderId}
                </h5>
                <button
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedOrder(null)}
                />
              </div>
              <div className="modal-body">
                {/* Thông tin khách */}
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <h6 className="fw-bold border-bottom pb-1">👤 Thông tin khách hàng</h6>
                    <p className="mb-1"><strong>Tên:</strong> {selectedOrder.customerName}</p>
                    <p className="mb-1"><strong>SĐT:</strong> {selectedOrder.customerPhone}</p>
                    {selectedOrder.customerAddress && (
                      <p className="mb-1"><strong>Địa chỉ:</strong> {selectedOrder.customerAddress}</p>
                    )}
                  </div>
                  <div className="col-md-6">
                    <h6 className="fw-bold border-bottom pb-1">🧾 Thông tin đơn hàng</h6>
                    <p className="mb-1"><strong>Loại:</strong> {ORDER_TYPE_CONFIG[selectedOrder.orderType]}</p>
                    {selectedOrder.tableName && (
                      <p className="mb-1"><strong>Bàn:</strong> {selectedOrder.tableName} — {selectedOrder.tableLocation}</p>
                    )}
                    <p className="mb-1">
                      <strong>Thanh toán:</strong>{" "}
                      {selectedOrder.paymentMethod === "cod" ? "💵 Tiền mặt" : "🏦 Chuyển khoản"}
                    </p>
                    <p className="mb-1">
                      <strong>Trạng thái TT:</strong>{" "}
                      <span className={`badge ${PAYMENT_CONFIG[selectedOrder.paymentStatus]?.badge}`}>
                        {PAYMENT_CONFIG[selectedOrder.paymentStatus]?.label}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Danh sách sản phẩm */}
                <h6 className="fw-bold border-bottom pb-1">🍕 Sản phẩm đặt</h6>
                <table className="table table-sm table-bordered mb-3">
                  <thead className="table-light">
                    <tr>
                      <th>Sản phẩm</th>
                      <th className="text-center">SL</th>
                      <th className="text-end">Đơn giá</th>
                      <th className="text-end">Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(selectedOrder.items || []).map((item, i) => (
                      <tr key={i}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            {item.image && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={item.image} alt={item.name} style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 4 }} />
                            )}
                            <span>{item.name}</span>
                          </div>
                        </td>
                        <td className="text-center">{item.quantity}</td>
                        <td className="text-end">{item.price?.toLocaleString("vi-VN")}đ</td>
                        <td className="text-end fw-semibold">
                          {(item.price * item.quantity)?.toLocaleString("vi-VN")}đ
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="table-dark">
                      <td colSpan="3" className="text-end fw-bold">Tổng cộng:</td>
                      <td className="text-end fw-bold text-warning">
                        {selectedOrder.totalAmount?.toLocaleString("vi-VN")}đ
                      </td>
                    </tr>
                  </tfoot>
                </table>

                {/* Cập nhật trạng thái */}
                <h6 className="fw-bold border-bottom pb-1">⚙️ Cập nhật trạng thái</h6>
                <div className="d-flex gap-2 flex-wrap">
                  {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                    <button
                      key={key}
                      className={`btn btn-sm ${selectedOrder.status === key ? "btn-dark" : "btn-outline-secondary"}`}
                      disabled={updating === selectedOrder._id}
                      onClick={async () => {
                        if (selectedOrder.status === key) return;
                        await updateOrderField(selectedOrder._id, { status: key });
                        setSelectedOrder((prev) => ({ ...prev, status: key }));
                      }}
                    >
                      <span className={`badge ${cfg.badge} me-1`}>&nbsp;</span>
                      {cfg.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="modal-footer">
                <small className="text-muted me-auto">
                  Tạo lúc: {new Date(selectedOrder.createdAt).toLocaleString("vi-VN")}
                </small>
                <button className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
