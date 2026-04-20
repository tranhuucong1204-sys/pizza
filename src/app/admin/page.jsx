"use client";

import { useEffect, useState } from "react";
import RevenueChart from "@/components/RevenueChart";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/admin/stats");
        const json = await res.json();
        if (json.success) {
          setData(json);
        }
      } catch (error) {
        console.error("Fetch dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const statusMap = {
    pending: { label: "Đang chờ", class: "bg-secondary" },
    confirmed: { label: "Đã xác nhận", class: "bg-primary" },
    shipped: { label: "Đang giao", class: "bg-info" },
    delivered: { label: "Hoàn thành", class: "bg-success" },
    cancelled: { label: "Đã hủy", class: "bg-danger" },
  };

  if (loading) {
    return (
      <div className="content">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Đang tải...</span>
          </div>
          <p className="mt-2">Đang tải dữ liệu tổng quan...</p>
        </div>
      </div>
    );
  }

  const { stats, chart, recentOrders } = data || {};

  return (
    <div className="content">
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-muted small text-uppercase fw-bold">Doanh thu hôm nay</h5>
              <h3 className="text-success fw-bold">{formatCurrency(stats?.revenueToday || 0)}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-muted small text-uppercase fw-bold">Đơn hàng hôm nay</h5>
              <h3 className="text-primary fw-bold">{stats?.ordersToday || 0}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-muted small text-uppercase fw-bold">Khách hàng mới</h5>
              <h3 className="text-info fw-bold">{stats?.usersToday || 0}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center shadow border-0">
            <div className="card-body">
              <h5 className="card-title text-muted small text-uppercase fw-bold">Bàn đang sử dụng</h5>
              <h3 className="text-warning fw-bold">
                {stats?.tablesInUse || 0}/{stats?.totalTables || 20}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow border-0 mb-4">
        <div className="card-body">
          <h4 className="card-title mb-4 fw-bold">Diễn biến doanh thu (7 ngày)</h4>
          <div style={{ height: "400px", display: "flex", justifyContent: "center" }}>
            <RevenueChart labels={chart?.labels} dataValues={chart?.data} />
          </div>
        </div>
      </div>

      <div className="card shadow border-0">
        <div className="card-body">
          <h4 className="card-title mb-4 fw-bold">Đơn hàng gần đây</h4>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Mã đơn</th>
                  <th>Khách hàng</th>
                  <th>Giá trị</th>
                  <th>Thời gian</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders && recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="fw-bold text-primary">#{order.orderId}</td>
                      <td>
                        <div>{order.customerName}</div>
                        <div className="small text-muted">{order.customerPhone}</div>
                      </td>
                      <td className="fw-bold">{formatCurrency(order.totalAmount)}</td>
                      <td>{new Date(order.createdAt).toLocaleString("vi-VN")}</td>
                      <td>
                        <span className={`badge ${statusMap[order.status]?.class || "bg-secondary"}`}>
                          {statusMap[order.status]?.label || order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-muted">
                      Chưa có đơn hàng nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
