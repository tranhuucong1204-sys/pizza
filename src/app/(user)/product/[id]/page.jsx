import { getProductById } from "@/libs/actions/productActions";
import ProductActions from "@/components/ProductActions";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return notFound();
  }

  return (
    <main className="container mt-5 pt-5 pb-5">
      <div className="row g-5">
        <div className="col-md-6 mb-4">
          <div className="product-image-container shadow-lg rounded-4 overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="img-fluid" 
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
        <div className="col-md-6">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/" className="text-decoration-none text-muted">Trang chủ</a></li>
              <li className="breadcrumb-item active fw-bold" aria-current="page">{product.name}</li>
            </ol>
          </nav>
          
          <h1 className="display-5 fw-bold mb-3 text-dark">{product.name}</h1>
          <p className="lead text-muted mb-4" style={{ lineHeight: '1.8' }}>
            {product.description || "Trải nghiệm hương vị Ý đích thực với nguyên liệu tươi ngon nhất từ lò gạch nung truyền thống."}
          </p>
          
          <div className="d-flex align-items-center mb-5">
            <h2 className="text-danger display-6 fw-bold me-3 mb-0">{product.price.toLocaleString('vi-VN')}đ</h2>
            <span className="badge bg-success px-3 py-2">Sẵn sàng phục vụ</span>
          </div>

          <ProductActions product={product} />

          <div className="accordion accordion-flush border-top mt-4" id="productInfo">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button fw-bold text-dark px-0 bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#details">
                  🏠 Câu chuyện sản phẩm
                </button>
              </h2>
              <div id="details" className="accordion-collapse collapse show">
                <div className="accordion-body px-0 py-3 text-muted">
                  Mỗi chiếc pizza tại Bbang Pizza là một câu chuyện về niềm đam mê. Chúng tôi sử dụng bột ủ men tự nhiên trong 48 giờ, nướng trực tiếp trên đá gạch nung để giữ trọn vẹn hương vị truyền thống.
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed fw-bold text-dark px-0 bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#shipping">
                  🛵 Quy trình giao hàng
                </button>
              </h2>
              <div id="shipping" className="accordion-collapse collapse">
                <div className="accordion-body px-0 py-3 text-muted">
                  Giao hàng siêu tốc trong vòng 30 phút. Đảm bảo pizza vẫn còn nóng hổi và phô mai vẫn còn kéo sợi khi đến tay bạn.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
