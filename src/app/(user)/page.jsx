import AddToCart from "@/components/AddToCart";
import MenuToolbar from "@/components/MenuToolbar";
import Pagination from "@/components/Pagination";
import { getAllProducts } from "@/libs/actions/productActions";

export const dynamic = 'force-dynamic';

export default async function Menu({ searchParams }){
  const { search, category, sort, order, page } = await searchParams;
  
  const { products, totalPages, currentPage, totalProducts } = await getAllProducts({
    search, category, sort, order, page
  });

  const isFiltering = search || category;

  return(
    <main>
      <section id="hero">
          <div className="hero-content">
              <span className="hero-badge">SINCE 1998</span>
              <h1>Tinh hoa nghệ thuật <br/> <span>từ lò gạch nung</span></h1>
              <p>Trải nghiệm hương vị Ý đích thực với kỹ thuật ủ bột thủ công 48h.</p>
              <div className="hero-btns mt-4">
                <a href="#menu" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Khám Phá Thực Đơn</a>
                <a href="#introduce" className="btn-outline-white ms-3" style={{ textDecoration: 'none', display: 'inline-block' }}>Về Chúng Tôi</a>
              </div>
          </div>
      </section>

      {/* SECTION GIỚI THIỆU - INTRODUCE */}
      {!isFiltering && (
          <section id="introduce" className="section-padding overflow-hidden">
              <div className="container">
                  <div className="row align-items-center g-5">
                      <div className="col-lg-6 order-2 order-lg-1">
                            <div className="pe-lg-5">
                                <span className="text-danger fw-bold text-uppercase letter-spacing-2 mb-2 d-block small">Tinh hoa ẩm thực</span>
                                <h2 className="display-5 fw-bold mb-4 text-dark">Hơn cả một chiếc Pizza, <br/> đó là đam mê của chúng tôi</h2>
                                <p className="lead text-muted mb-5">Tại Bbang Pizza, mỗi chiếc bánh là một tác phẩm nghệ thuật được chăm chút tỉ mỉ từ khâu chọn nguyên liệu đến khi ra lò hôi hổi.</p>
                                
                                <div className="intro-features">
                                    <div className="d-flex align-items-start mb-4">
                                        <div className="icon-box bg-white shadow-sm border text-danger rounded-4 me-3">🔥</div>
                                        <div>
                                            <h6 className="fw-bold mb-1">Lò Gạch Nung Truyền Thống</h6>
                                            <p className="text-muted small mb-0">Nướng trực tiếp trên đá, giữ trọn vị giòn tan và hương thơm mộc mạc.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start mb-4">
                                        <div className="icon-box bg-white shadow-sm border text-success rounded-4 me-3">🌿</div>
                                        <div>
                                            <h6 className="fw-bold mb-1">Nguyên Liệu Organic</h6>
                                            <p className="text-muted small mb-0">Tuyển chọn từ những nông trang tiêu chuẩn, tươi sạch mỗi ngày.</p>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-start">
                                        <div className="icon-box bg-white shadow-sm border text-primary rounded-4 me-3">👨‍🍳</div>
                                        <div>
                                            <h6 className="fw-bold mb-1">Nghệ Nhân Nhào Bột</h6>
                                            <p className="text-muted small mb-0">Kỹ thuật quay tay điêu luyện tạo độ đàn hồi hoàn hảo cho đế bánh.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                      </div>
                      <div className="col-lg-6 order-1 order-lg-2">
                            <div className="intro-image-grid ps-lg-4">
                                <img src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=1000&auto=format&fit=crop" alt="Bí quyết Bbang" className="img-main rounded-5 shadow-lg" />
                                <div className="intro-badge-stats">
                                    <span className="number">25+</span>
                                    <span className="text">Năm Đỏ Lửa</span>
                                </div>
                            </div>
                      </div>
                  </div>
              </div>
          </section>
      )}

      <section id="menu" className="section-padding bg-light">
          <div className="container">
              <div className="text-center mb-5">
                  <h2 className="fw-bold text-dark">{search ? `Kết quả tìm kiếm cho: "${search}"` : category ? `Danh mục: ${category}` : "Thực Đơn Tinh Tuyển"}</h2>
                  <div className="divider mx-auto"></div>
                  {isFiltering && <p className="text-muted mt-2">Tìm thấy {totalProducts} sản phẩm phù hợp</p>}
              </div>

              {/* TOOLBAR */}
              <MenuToolbar />
              
              {products.length === 0 ? (
                <div className="text-center py-5 shadow-sm rounded-4 bg-white mt-4">
                    <div className="display-1 mb-3">🔍</div>
                    <p className="lead text-muted mb-4">Rất tiếc, chúng tôi không tìm thấy món Pizza bạn yêu cầu.</p>
                    <a href="/" className="btn btn-danger px-4 rounded-pill fw-bold">Trở lại thực đơn gốc</a>
                </div>
              ) : (
                <>
                    <div className="menu-grid mt-4">
                        {products.map((p) => (
                        <div key={p._id} className="menu-item border-0 shadow-sm rounded-4 overflow-hidden bg-white d-flex flex-column h-100 position-relative">
                            <a href={`/product/${p._id}`} style={{ textDecoration: 'none', color: 'inherit', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <div className="position-relative" style={{ height: '240px', width: '100%', overflow: 'hidden' }}>
                                    <img src={p.image} alt={p.name} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                                </div>
                                
                                <div className="p-3 d-flex flex-column flex-grow-1 text-center">
                                    <h3 className="h6 fw-bold mb-2 text-dark" style={{ lineHeight: '1.4' }}>{p.name}</h3>
                                    <div className="badge bg-danger text-white mx-auto mb-2 px-3 py-1 rounded-pill fw-medium shadow-sm" style={{fontSize: '11px', letterSpacing: '0.5px'}}>{p.category}</div>
                                    <div className="rating small text-warning mb-1" style={{ letterSpacing: '2px', fontSize: '11px' }}>★★★★★</div>
                                    <p className="text-muted small mb-0 mt-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '40px' }}>{p.description}</p>
                                </div>
                            </a>
                            
                            <div className="p-3 border-top d-flex justify-content-between align-items-center bg-white mt-auto">
                                <span className="price text-danger fw-bold fs-6 mb-0">{p.price.toLocaleString('vi-VN')}đ</span>
                                <AddToCart product={p}>
                                    Thêm +
                                </AddToCart>
                            </div>
                        </div>
                        ))}
                    </div>

                    <Pagination totalPages={totalPages} currentPage={currentPage} />
                </>
              )}
          </div>
      </section>

      {/* Các section khác giữ nguyên */}
      {!isFiltering && (
          <>
            <section id="promotions" className="section-padding">
                <div className="text-center">
                    <h2>Ưu Đãi Đặc Quyền</h2>
                    <p style={{ color: '#666', marginTop: '10px' }}>Săn deal hời mỗi ngày, tận hưởng niềm vui trọn vẹn.</p>
                </div>
                <div className="promo-grid">
                    <div className="promo-card">
                        <div className="promo-badge">-20%</div>
                        <div className="promo-content">
                            <h3>Combo Tình Yêu</h3>
                            <p>1 Pizza Size M + 2 Nước ngọt + 1 Salad</p>
                            <div className="promo-price">
                                <span className="old-price">350.000đ</span>
                                <span className="new-price">280.000đ</span>
                            </div>
                            <button className="btn-primary btn-sm">Lấy Mã Ngay</button>
                        </div>
                    </div>
                    <div className="promo-card bg-dark">
                        <div className="promo-badge" style={{ background: '#f39c12' }}>Freeship</div>
                        <div className="promo-content text-light">
                            <h3>Trưa Nay Ăn Gì?</h3>
                            <p>Miễn phí giao hàng cho mọi đơn hàng đặt trước 11h trưa.</p>
                            <div className="promo-code-box">
                                <span className="code">TRUAVUI</span>
                                <button className="btn-copy">Sao chép</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
          </>
      )}
    </main>
  )
}