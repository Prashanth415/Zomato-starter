import React from "react";

export default function Pagination({ total, currentPage, pageSize, onPage }) {
  const totalPages = Math.ceil(total / pageSize);
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-6 gap-2">
      <button onClick={() => onPage(currentPage - 1)} disabled={currentPage === 1} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i+1} onClick={() => onPage(i+1)} className={`px-3 py-1 border rounded ${currentPage === i+1 ? "bg-blue-500 text-white" : ""}`}>{i+1}</button>
      ))}
      <button onClick={() => onPage(currentPage + 1)} disabled={currentPage === totalPages} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
    </div>
  );
}
