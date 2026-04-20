"use client"

import AddToCart from "@/components/AddToCart";

export default function ProductActions({ product }) {
    const handleBuyNow = () => {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        const index = cart.findIndex(p => p._id === product._id);
        if (index >= 0) {
            cart[index].quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.href = "/cart";
    };

    return (
        <div className="card bg-light border-0 p-4 mb-4">
            <div className="d-flex flex-column gap-3 mb-3">
                <div className="d-flex align-items-center">
                    <span className="me-3 fw-bold">Số lượng:</span>
                    <AddToCart product={product}>Thêm giỏ hàng</AddToCart>
                </div>
                <button 
                    className="btn btn-danger btn-lg w-100 fw-bold shadow-sm"
                    onClick={handleBuyNow}
                >
                    MUA NGAY
                </button>
            </div>
            <p className="small text-muted mb-0"><i className="bi bi-truck me-1"></i> Miễn phí giao hàng cho đơn hàng trên 500k.</p>
        </div>
    );
}
