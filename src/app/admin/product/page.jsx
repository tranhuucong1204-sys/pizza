"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (Array.isArray(data)) {
        setProducts(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchProducts(); // Tải lại danh sách
      } else {
        alert("Lỗi khi xóa sản phẩm");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi server");
    }
  };

  return (
    <div className="content">
      <div className="card shadow">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="card-title">Danh sách sản phẩm</h4>
            <Link className="btn btn-outline-dark" href="/admin/product/create">
              + Thêm sản phẩm
            </Link>
          </div>
          <div className="table-responsive">
            <table className="table table-bordered align-middle table-hover">
              <thead className="table-dark">
                <tr>
                  <th style={{ width: "80px" }}>Ảnh</th>
                  <th>Mã SP</th>
                  <th>Tên sản phẩm</th>
                  <th>Giá</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      Chưa có sản phẩm nào
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product._id}>
                      <td className="text-center">
                        {product.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.image}
                            alt={product.name}
                            style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "5px" }}
                          />
                        ) : (
                          <div style={{ width: "50px", height: "50px", backgroundColor: "#ddd", borderRadius: "5px", display: "inline-block" }}></div>
                        )}
                      </td>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>{product.price?.toLocaleString()}đ</td>
                      <td>
                        {product.status === "inactive" ? (
                          <span className="badge bg-secondary">Ngừng bán</span>
                        ) : (
                          <span className="badge bg-success">Đang bán</span>
                        )}
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <Link
                            href={`/admin/product/${product._id}/update`}
                            className="btn btn-warning btn-sm"
                          >
                            Sửa
                          </Link>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="btn btn-danger btn-sm"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}