import Header from "@/components/Header";

export default function UserLayout({ children }) {
  return (
    <>
      <Header />

      {children}

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h4>Bbang Pizza.</h4>
            <p>Mang hương vị Ý nguyên bản đến bàn ăn của bạn, với sự tận tâm trong từng nguyên liệu và kỹ thuật ủ bột thủ công.</p>
          </div>

          <div className="footer-col">
            <h4>Khám Phá</h4>
            <ul>
              <li><a href="/">Trang Chủ</a></li>
              <li><a href="/#menu">Thực Đơn</a></li>
              <li><a href="/cart">Giỏ Hàng Của Tôi</a></li>
              <li><a href="/profile">Hồ Sơ Của Tôi</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Hệ Thống Nội Bộ</h4>
            <ul>
              <li><a href="/admin">Trang Quản Trị</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Nhận Ưu Đãi</h4>
            <p>Để lại email để không bỏ lỡ những voucher hấp dẫn.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Nhập email..." required />
              <button type="submit">Gửi</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Bbang Pizza. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
