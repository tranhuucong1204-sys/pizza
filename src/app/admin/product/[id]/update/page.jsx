"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function UpdateProduct() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    price: "",
    status: "active",
    category: "Khác",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      if (res.ok) {
        setFormData({
          id: data.id || "",
          name: data.name || "",
          price: data.price || "",
          status: data.status || "active",
          category: data.category || "Khác",
          image: data.image || "",
        });
      } else {
        alert(data.error || "Không tìm thấy sản phẩm");
        router.push("/admin/product");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi máy chủ khi tải dữ liệu");
    } finally {
      setFetching(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result }); // Base64 string
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Cập nhật sản phẩm thành công!");
        router.push("/admin/product");
      } else {
        alert(data.error || "Lỗi khi cập nhật sản phẩm");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi máy chủ");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="content text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="card shadow">
        <div className="card-body">
          <h4 className="card-title mb-4">Sửa sản phẩm</h4>
          <form onSubmit={handleSubmit}>
            <div className="row row-cols-2">
              <div className="mb-3">
                <label htmlFor="productId" className="form-label">
                  Mã sản phẩm
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="productId"
                  placeholder="Mã sản phẩm"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="productName" className="form-label">
                  Tên sản phẩm
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="productName"
                  placeholder="Nhập tên sản phẩm"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="row row-cols-2">
              <div className="mb-3">
                <label htmlFor="price" className="form-label">
                  Giá (VNĐ)
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="price"
                  placeholder="Nhập giá sản phẩm"
                  required
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="status" className="form-label">
                  Trạng thái
                </label>
                <select
                  className="form-select"
                  id="status"
                  required
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="active">Đang bán</option>
                  <option value="inactive">Ngừng bán</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="category" className="form-label">
                Danh mục
              </label>
              <input
                type="text"
                className="form-control"
                id="category"
                placeholder="Nhập danh mục sản phẩm (Mặc định: Khác)"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="image" className="form-label">
                Ảnh sản phẩm (Để trống nếu không muốn đổi)
              </label>
              <input
                type="file"
                className="form-control"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
              />
              {formData.image && (
                <div className="mt-3">
                  <img src={formData.image} alt="Preview" style={{ maxWidth: "200px", borderRadius: "8px" }} />
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-dark" disabled={loading}>
              {loading ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
            <Link href="/admin/product" className="btn btn-outline-secondary ms-2">
              Hủy
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}