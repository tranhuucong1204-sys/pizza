"use client"

import { useEffect, useState } from "react";

export default function AddToCart({ product, children }) {
  const [cart, setCart] = useState([]);
  const [quantity, setQuantity] = useState(0);

  // Lấy giỏ hàng từ localStorage khi component mount
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
    const productInCart = storedCart.find((p) => p._id === product._id);
    setQuantity(productInCart ? productInCart.quantity : 0);
  }, [product._id]);

  const updateCart = (newQty) => {
    if (newQty < 0) return;
    
    // Đọc dữ liệu mới nhất từ localStorage ngay tại thời điểm click
    const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");
    let updatedCart = [...currentCart];
    const index = updatedCart.findIndex((p) => p._id === product._id);

    if (newQty > 0) {
      if (index >= 0) {
        updatedCart[index].quantity = newQty;
      } else {
        updatedCart.push({ ...product, quantity: newQty });
      }
    } else {
      if (index >= 0) {
        updatedCart.splice(index, 1);
      }
    }

    // Cập nhật storage và local state
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setQuantity(newQty);
    setCart(updatedCart);
  };

  if (quantity === 0) {
    return (
      <button 
        className="btn btn-sm btn-danger rounded-pill fw-bold px-4 shadow-sm transition-all hover-scale" 
        onClick={() => updateCart(1)}
        style={{ fontSize: '13px' }}
      >
        {children}
      </button>
    );
  } else {
    return (
      <div className="d-flex align-items-center bg-danger-subtle rounded-pill shadow-sm" style={{height: '34px', overflow: 'hidden'}}>
        <button 
            className="btn btn-sm border-0 fw-bold text-danger px-3 d-flex align-items-center justify-content-center transition-all bg-transparent" 
            style={{height: '100%', borderRadius: 0}}
            onClick={() => updateCart(quantity - 1)}
        >
            -
        </button>
        <div className="fw-bold text-dark px-2 d-flex align-items-center justify-content-center" style={{minWidth: '24px', fontSize: '14px', background: 'transparent'}}>
            {quantity}
        </div>
        <button 
            className="btn btn-sm border-0 fw-bold text-danger px-3 d-flex align-items-center justify-content-center transition-all bg-transparent" 
            style={{height: '100%', borderRadius: 0}}
            onClick={() => updateCart(quantity + 1)}
        >
            +
        </button>
      </div>
    );
  }
}
