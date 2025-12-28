import React from 'react';

export default function Pagination({ page, setPage }) {
  const total = 5; // mock
  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        onClick={() => setPage(p => Math.max(p - 1, 1))}
        disabled={page === 1}
        className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 duration-300"
      >
        Prev
      </button>
      {[...Array(total)].map((_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          className={`px-4 py-2 rounded-xl duration-300 ${
            page === i + 1 ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => setPage(p => Math.min(p + 1, total))}
        disabled={page === total}
        className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 duration-300"
      >
        Next
      </button>
    </div>
  );
}