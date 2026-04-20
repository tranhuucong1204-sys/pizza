"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function MenuToolbar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentSearch = searchParams.get('search') || "";
    const currentCategory = searchParams.get('category') || "Tất cả";
    const currentSort = searchParams.get('sort') || "id";
    const currentOrder = searchParams.get('order') || "asc";

    const [search, setSearch] = useState(currentSearch);
    
    // Derived state for the sort dropdown combination (sort + order)
    let currentSortValue = `${currentSort}-${currentOrder}`;
    
    const categories = ["Tất cả", "Hải Sản", "Thịt", "Phô Mai"];

    const updateParams = (updates) => {
        const params = new URLSearchParams(searchParams.toString());
        
        Object.keys(updates).forEach(key => {
            if (updates[key]) {
                params.set(key, updates[key]);
            } else {
                params.delete(key);
            }
        });
        
        // Reset to page 1 whenever filters change
        params.set('page', '1');

        router.push(`/?${params.toString()}#menu`, { scroll: false });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        updateParams({ search });
    };

    const handleCategoryClick = (cat) => {
        updateParams({ category: cat === "Tất cả" ? "" : cat });
    };

    const handleSortChange = (e) => {
        const val = e.target.value;
        if (val === "price-asc") updateParams({ sort: "price", order: "asc" });
        else if (val === "price-desc") updateParams({ sort: "price", order: "desc" });
        else if (val === "name-asc") updateParams({ sort: "name", order: "asc" });
        else updateParams({ sort: "id", order: "asc" });
    };

    return (
        <div className="menu-toolbar bg-white p-3 rounded-4 shadow-sm mb-4 border" style={{borderColor: '#eee'}}>
            {/* Category Pills */}
            <div className="d-flex flex-wrap gap-2 mb-3 justify-content-center">
                {categories.map(cat => (
                    <button 
                        key={cat} 
                        onClick={() => handleCategoryClick(cat)}
                        className={`btn btn-sm rounded-pill px-4 fw-bold transition-all ${currentCategory === cat || (cat === "Tất cả" && !searchParams.get('category')) ? 'btn-danger shadow-sm' : 'btn-outline-secondary border-0 text-dark bg-light'}`}
                        style={{fontSize: '13px'}}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="row g-3 align-items-center">
                {/* Search Box */}
                <div className="col-12 col-md-8">
                    <form onSubmit={handleSearch} className="d-flex w-100">
                        <div className="input-group input-group-sm rounded-pill overflow-hidden border transition-all hover-shadow bg-light">
                            <span className="input-group-text bg-transparent border-0 text-muted ps-3">🔍</span>
                            <input 
                                type="text" 
                                className="form-control border-0 bg-transparent shadow-none px-2" 
                                placeholder="Tìm kiếm tên, mô tả bánh..." 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ height: '40px', fontSize: '14px' }}
                            />
                            {search && (
                                <button type="button" className="btn border-0 text-muted" onClick={() => { setSearch(""); updateParams({ search: "" }); }}>✖</button>
                            )}
                            <button type="submit" className="btn btn-dark px-4 fw-bold shadow-sm" style={{borderRadius: '0 50rem 50rem 0'}}>TÌM</button>
                        </div>
                    </form>
                </div>

                {/* Sort Dropdown */}
                <div className="col-12 col-md-4">
                    <select 
                        className="form-select w-100 rounded-pill border shadow-sm text-dark fw-bold" 
                        value={currentSortValue} 
                        onChange={handleSortChange}
                        style={{ height: '42px', fontSize: '13px', backgroundColor: '#fcfcfc' }}
                    >
                        <option value="id-asc" className="fw-medium">Sắp xếp Mặc định</option>
                        <option value="price-asc" className="fw-medium">Giá: Thấp đến Cao 📈</option>
                        <option value="price-desc" className="fw-medium">Giá: Cao xuống Thấp 📉</option>
                        <option value="name-asc" className="fw-medium">Tên: A-Z 🔠</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
