"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function Pagination({ totalPages, currentPage }) {
    const router = useRouter();
    const searchParams = useSearchParams();

    if (totalPages <= 1) return null;

    const navigateToPage = (targetPage) => {
        if (targetPage < 1 || targetPage > totalPages || targetPage === currentPage) return;
        
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', targetPage.toString());

        router.push(`/?${params.toString()}#menu`, { scroll: false });
    };

    // Calculate dynamic page ranges
    const getPageNumbers = () => {
        let pages = [];
        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, currentPage + 1);

        if (currentPage === 1) endPage = Math.min(totalPages, 3);
        if (currentPage === totalPages) startPage = Math.max(1, totalPages - 2);

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <nav aria-label="Page navigation" className="mt-5 d-flex justify-content-center">
            <ul className="pagination mb-0 align-items-center gap-2">
                
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`} style={{cursor: currentPage === 1 ? 'not-allowed' : 'pointer'}}>
                    <button className="page-link rounded-circle border-0 shadow-sm transition-all text-dark" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: currentPage === 1 ? '#f5f5f5' : '#fff' }} onClick={() => navigateToPage(currentPage - 1)}>
                        <span aria-hidden="true" className="fw-bold fs-5">&laquo;</span>
                    </button>
                </li>

                {getPageNumbers().map(pageNum => (
                    <li key={pageNum} className={`page-item ${currentPage === pageNum ? 'active' : ''}`}>
                        <button 
                            className={`page-link rounded-circle border-0 shadow-sm fw-bold transition-all ${currentPage === pageNum ? 'bg-danger text-white' : 'text-dark bg-white hover-scale'}`}
                            style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            onClick={() => navigateToPage(pageNum)}
                        >
                            {pageNum}
                        </button>
                    </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`} style={{cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'}}>
                    <button className="page-link rounded-circle border-0 shadow-sm transition-all text-dark" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: currentPage === totalPages ? '#f5f5f5' : '#fff' }} onClick={() => navigateToPage(currentPage + 1)}>
                        <span aria-hidden="true" className="fw-bold fs-5">&raquo;</span>
                    </button>
                </li>

            </ul>
        </nav>
    );
}
