"use client"

import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: ""
  });
  const [isOrdering, setIsOrdering] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bank_transfer");
  const [orderType, setOrderType] = useState("delivery");
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);

    // Đọc thông tin user cũ nếu có
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.phone) {
      setCustomerInfo(prev => ({ ...prev, ...user }));
    }

    // Lấy danh sách bàn từ Database
    const fetchTables = async () => {
      try {
        const res = await fetch("/api/tables");
        if (res.ok) {
          const data = await res.json();
          setTables(data);
        }
      } catch (err) {
        console.error("Lỗi lấy danh sách bàn:", err);
      }
    };
    fetchTables();
  }, []);

  const updateQuantity = (id, delta) => {
    const newCart = cart.map(item => {
      if (item._id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0);

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeItem = (id) => {
    const newCart = cart.filter(item => item._id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("Giỏ hàng trống!");

    setIsOrdering(true);
    try {
      const selectedTableObj = tables.find(t => t.name === selectedTable);

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerInfo.name,
          customerPhone: customerInfo.phone,
          customerAddress: orderType === 'delivery' ? customerInfo.address : '',
          orderType: orderType,
          tableName: orderType === 'dine_in' ? selectedTable : null,
          tableLocation: orderType === 'dine_in' && selectedTableObj ? selectedTableObj.location : null,
          items: cart,
          totalAmount: totalAmount,
          paymentMethod: paymentMethod
        })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("user", JSON.stringify(customerInfo));

        if (paymentMethod === "bank_transfer") {
          setQrCode(data.qrUrl);
        } else {
          completePayment();
        }
      } else {
        alert("Có lỗi xảy ra khi đặt hàng!");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối server!");
    } finally {
      setIsOrdering(false);
    }
  };

  const completePayment = () => {
    localStorage.removeItem("cart");
    window.location.href = "/success";
  };

  if (qrCode) {
    return (
      <div className="container mt-5 pt-5 text-center pb-5">
        <h2 className="mb-4 text-success fw-bold">🎉 Đã nhận đơn hàng!</h2>
        <div className="card shadow mx-auto border-0 rounded-4" style={{ maxWidth: '450px' }}>
          <div className="card-body p-4">
            <p className="fw-bold mb-3 text-muted">Vui lòng quét mã QR để thanh toán:</p>
            <img src={qrCode} alt="Payment QR" className="img-fluid mb-4 shadow-sm" style={{ borderRadius: '20px', border: '1px solid #eee' }} />
            <h3 className="text-danger fw-bold mb-2 display-6">{totalAmount.toLocaleString('vi-VN')}đ</h3>
            <p className="text-muted small mb-4">Nội dung chuyển khoản đã được tạo sẵn.</p>
            <button className="btn btn-success btn-lg w-100 fw-bold py-3 rounded-3" onClick={completePayment}>TÔI ĐÃ CHUYỂN KHOẢN XONG</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="container mt-5 pt-5 pb-5">
      <h1 className="mb-5 text-center fw-bold text-dark">Giỏ hàng của bạn</h1>

      {cart.length === 0 ? (
        <div className="text-center py-5 shadow-sm rounded-4 bg-white">
          <div className="display-1 mb-4">🛒</div>
          <p className="lead text-muted mb-4">Giỏ hàng đang trống, hãy lấp đầy bằng pizza nóng hổi!</p>
          <a href="/" className="btn btn-danger btn-lg px-5 fw-bold rounded-pill">Khám phá thực đơn ngay</a>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden h-100">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="ps-4 py-4 border-0">Sản phẩm</th>
                        <th className="py-4 border-0 text-center">Số lượng</th>
                        <th className="py-4 border-0">Giá</th>
                        <th className="py-4 border-0">Tổng</th>
                        <th className="pe-4 py-4 border-0"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map(item => (
                        <tr key={item._id}>
                          <td className="ps-4 py-4">
                            <div className="d-flex align-items-center">
                              <img src={item.image} alt={item.name} className="rounded-4 me-3 shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                              <div>
                                <div className="fw-bold text-dark h6 mb-1">{item.name}</div>
                                <div className="small text-muted op-5">#{item._id.substring(item._id.length - 6)}</div>
                              </div>
                            </div>
                          </td>
                          <td className="text-center">
                            <div className="d-inline-flex align-items-center bg-light rounded-pill p-1">
                              <button className="btn btn-sm btn-white rounded-circle shadow-sm p-0" style={{ width: '28px', height: '28px' }} onClick={() => updateQuantity(item._id, -1)}>−</button>
                              <span className="mx-3 fw-bold" style={{ minWidth: '20px' }}>{item.quantity}</span>
                              <button className="btn btn-sm btn-white rounded-circle shadow-sm p-0" style={{ width: '28px', height: '28px' }} onClick={() => updateQuantity(item._id, 1)}>+</button>
                            </div>
                          </td>
                          <td className="text-muted">{item.price.toLocaleString('vi-VN')}đ</td>
                          <td className="fw-bold text-danger">{(item.price * item.quantity).toLocaleString('vi-VN')}đ</td>
                          <td className="pe-4 text-end">
                            <button className="btn btn-link text-danger p-0 text-decoration-none h5 mb-0" onClick={() => removeItem(item._id)} title="Xóa">✕</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-4 text-dark">Thông tin đơn hàng</h4>
                <form onSubmit={handleOrder}>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted text-uppercase mb-1">Họ và tên</label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-light-subtle rounded-3"
                      placeholder="Nhập họ tên của bạn"
                      required
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted text-uppercase mb-1">Số điện thoại</label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-light-subtle rounded-3"
                      placeholder="0xxx xxx xxx"
                      required
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-muted text-uppercase mb-2">Hình thức nhận hàng</label>
                    <div className="d-flex gap-3 mb-3">
                        <div className={`flex-fill p-2 border rounded-3 cursor-pointer text-center transition-all ${orderType === 'delivery' ? 'border-danger bg-danger-subtle text-danger fw-bold' : 'bg-light text-muted'}`} onClick={() => setOrderType('delivery')}>
                            🛵 Giao tận nơi
                        </div>
                        <div className={`flex-fill p-2 border rounded-3 cursor-pointer text-center transition-all ${orderType === 'dine_in' ? 'border-danger bg-danger-subtle text-danger fw-bold' : 'bg-light text-muted'}`} onClick={() => setOrderType('dine_in')}>
                            🍽 Ăn tại quán
                        </div>
                    </div>
                  </div>

                  {orderType === 'delivery' ? (
                    <div className="mb-4">
                      <label className="form-label small fw-bold text-muted text-uppercase mb-1">Địa chỉ giao hàng</label>
                      <textarea 
                          className="form-control form-control-lg border-light-subtle rounded-3" 
                          placeholder="Số nhà, đường, phường, quận..."
                          rows="3" 
                          required={orderType === 'delivery'}
                          value={customerInfo.address}
                          onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      ></textarea>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <label className="form-label small fw-bold text-muted text-uppercase mb-1">Chọn Bàn</label>
                      <select 
                          className="form-select form-select-lg border-light-subtle rounded-3" 
                          required={orderType === 'dine_in'}
                          value={selectedTable}
                          onChange={(e) => setSelectedTable(e.target.value)}
                      >
                          <option value="">-- Vui lòng chọn bàn --</option>
                          {tables.map((table) => (
                              <option key={table._id} value={table.name}>
                                  {table.name} ({table.location}) - {table.description}
                              </option>
                          ))}
                      </select>
                    </div>
                  )}

                  <div className="mb-4">
                    <label className="form-label small fw-bold text-muted text-uppercase mb-2">Phương thức thanh toán</label>
                    <div className="d-flex flex-column gap-2">
                      <div className={`p-3 border rounded-4 cursor-pointer d-flex align-items-center justify-content-between transition-all ${paymentMethod === 'bank_transfer' ? 'border-danger bg-danger-subtle' : 'bg-light border-transparent'}`} onClick={() => setPaymentMethod('bank_transfer')}>
                        <div className="d-flex align-items-center">
                          <span className="h4 mb-0 me-3">🏦</span>
                          <div>
                            <span className="d-block fw-bold small">Chuyển khoản QR</span>
                            <span className="text-muted" style={{ fontSize: '11px' }}>Xác nhận tức thì qua VietQR</span>
                          </div>
                        </div>
                        <div className={`rounded-circle border d-flex align-items-center justify-content-center ${paymentMethod === 'bank_transfer' ? 'bg-danger border-danger' : 'border-secondary-subtle'}`} style={{ width: '20px', height: '20px' }}>
                          {paymentMethod === 'bank_transfer' && <span className="text-white" style={{ fontSize: '10px' }}>✓</span>}
                        </div>
                      </div>
                      <div className={`p-3 border rounded-4 cursor-pointer d-flex align-items-center justify-content-between transition-all ${paymentMethod === 'cod' ? 'border-danger bg-danger-subtle' : 'bg-light border-transparent'}`} onClick={() => setPaymentMethod('cod')}>
                        <div className="d-flex align-items-center">
                          <span className="h4 mb-0 me-3">💵</span>
                          <div>
                            <span className="d-block fw-bold small">Tiền mặt (COD)</span>
                            <span className="text-muted" style={{ fontSize: '11px' }}>Thanh toán khi nhận hàng</span>
                          </div>
                        </div>
                        <div className={`rounded-circle border d-flex align-items-center justify-content-center ${paymentMethod === 'cod' ? 'bg-danger border-danger' : 'border-secondary-subtle'}`} style={{ width: '20px', height: '20px' }}>
                          {paymentMethod === 'cod' && <span className="text-white" style={{ fontSize: '10px' }}>✓</span>}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-light p-4 rounded-4 mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-muted">Tổng giá trị sản phẩm</span>
                      <span className="fw-bold">{totalAmount.toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-muted">Phí giao nhận</span>
                      <span className="text-success fw-bold">FREE</span>
                    </div>
                    <hr className="my-3 border-secondary-subtle" />
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold h4 mb-0 text-dark">Thành tiền</span>
                      <span className="fw-bold h4 mb-0 text-danger">{totalAmount.toLocaleString('vi-VN')}đ</span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-danger btn-lg w-100 py-3 fw-bold rounded-4 shadow-sm border-0" disabled={isOrdering}>
                    {isOrdering ? "ĐANG XỬ LÝ..." : "ĐẶT HÀNG NGAY"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}