// app/pagination/PaginationControls.tsx
'use client';

import { JSX } from "react";

type Props = {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onPageSelect: (page: number) => void;
};

export default function PaginationControls({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  onPageSelect,
}: Props): JSX.Element {
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
      <button onClick={onPrev} disabled={currentPage === 1}>
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageSelect(page)}
          style={{
            fontWeight: currentPage === page ? 'bold' : 'normal',
          }}
        >
          {page}
        </button>
      ))}

      <button onClick={onNext} disabled={currentPage === totalPages}>
        Next
      </button>
    </div>
  );
}
