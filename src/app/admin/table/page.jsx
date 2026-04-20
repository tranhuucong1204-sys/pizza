"use client";

import { useState, useEffect } from "react";

export default function Table() {
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ id: "", name: "", location: "", description: "" });
    const [editingId, setEditingId] = useState(null); // Lưu _id của bàn đang sửa
    const [message, setMessage] = useState({ text: "", type: "" });

    // Fetch dữ liệu khi load trang
    const fetchTables = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/tables");
            const data = await res.json();
            if (res.ok) {
                setTables(data);
            }
        } catch (error) {
            console.error(error);
            setMessage({ text: "Lỗi kết nối máy chủ", type: "danger" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTables();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleEdit = (table) => {
        setEditingId(table._id);
        setFormData({
            id: table.id,
            name: table.name,
            location: table.location || "",
            description: table.description || ""
        });
        setMessage({ text: "", type: "" });
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({ id: "", name: "", location: "", description: "" });
        setMessage({ text: "", type: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: "", type: "" });

        const url = editingId ? `/api/tables/${editingId}` : "/api/tables";
        const method = editingId ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: Number(formData.id),
                    name: formData.name,
                    location: formData.location,
                    description: formData.description
                })
            });

            const data = await res.json();

            if (res.ok) {
                setMessage({ text: data.message, type: "success" });
                handleCancel();
                fetchTables();
            } else {
                setMessage({ text: data.error, type: "danger" });
            }
        } catch (error) {
            setMessage({ text: "Lỗi kết nối máy chủ", type: "danger" });
        }
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Bạn có chắc chắn muốn xóa ${name}?`)) return;

        try {
            const res = await fetch(`/api/tables/${id}`, { method: "DELETE" });
            const data = await res.json();

            if (res.ok) {
                fetchTables();
            } else {
                setMessage({ text: data.error || "Lỗi khi xóa", type: "danger" });
            }
        } catch (error) {
            setMessage({ text: "Lỗi kết nối máy chủ", type: "danger" });
        }
    };

    return (
        <div className="content">
            <div className="row">
                <div className="col-md-8">
                    <div className="card shadow mb-4">
                        <div className="card-body">
                            <h4 className="card-title mb-3">Danh sách bàn</h4>
                            
                            {message.text && (
                                <div className={`alert alert-${message.type} py-2`}>{message.text}</div>
                            )}

                            <div className="table-responsive">
                                <table className="table table-bordered align-middle text-center">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>ID Bàn</th>
                                            <th>Tên bàn</th>
                                            <th>Vị trí</th>
                                            <th>Mô tả</th>
                                            <th>Hành động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <tr>
                                                <td colSpan="5">Đang tải dữ liệu...</td>
                                            </tr>
                                        ) : tables.length === 0 ? (
                                            <tr>
                                                <td colSpan="5">Chưa có bàn nào. Hãy thêm mới!</td>
                                            </tr>
                                        ) : (
                                            tables.map((table) => (
                                                <tr key={table._id}>
                                                    <td className="fw-bold">{table.id}</td>
                                                    <td>{table.name}</td>
                                                    <td>{table.location}</td>
                                                    <td className="small text-muted">{table.description || "-"}</td>
                                                    <td>
                                                        <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(table)}>Sửa</button>
                                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(table._id, table.name)}>Xóa</button>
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

                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h4 className="card-title mb-3">{editingId ? "Sửa thông tin bàn" : "Thêm bàn mới"}</h4>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="id" className="form-label font-weight-bold d-block small">ID Bàn (Số nguyên)</label>
                                    <input
                                        type="number"
                                        className="form-control form-control-sm"
                                        id="id"
                                        placeholder="Ví dụ: 1"
                                        required
                                        value={formData.id}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label font-weight-bold d-block small">Tên bàn</label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm"
                                        id="name"
                                        placeholder="Ví dụ: Bàn số 1"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="location" className="form-label font-weight-bold d-block small">Vị trí (Khu vực)</label>
                                    <input
                                        type="text"
                                        className="form-control form-control-sm"
                                        id="location"
                                        placeholder="Ví dụ: Tầng trệt, Cạnh cửa..."
                                        required
                                        value={formData.location}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label font-weight-bold d-block small">Mô tả thêm (Tùy chọn)</label>
                                    <textarea
                                        className="form-control form-control-sm"
                                        id="description"
                                        rows="2"
                                        placeholder="Bàn 4 người, cạnh cửa sổ..."
                                        value={formData.description}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-dark w-100">
                                        {editingId ? "Lưu thay đổi" : "Thêm bàn"}
                                    </button>
                                    {editingId && (
                                        <button type="button" className="btn btn-outline-secondary w-100" onClick={handleCancel}>
                                            Hủy
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}