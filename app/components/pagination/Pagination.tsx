'use client';

import { useState, useMemo, useCallback, JSX } from 'react';
import { ITEMS, ITEMS_PER_PAGE } from './constants';
import PaginationList from './PaginationList';
import PaginationControls from './PaginationControls';

export default function Pagination(): JSX.Element {
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Derived state
  const totalPages = useMemo(() => {
    return Math.ceil(ITEMS.length / ITEMS_PER_PAGE);
  }, []);

  // Memoized paginated items
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return ITEMS.slice(startIndex, endIndex);
  }, [currentPage]);

  // Handlers
  const goToPage = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const nextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }, []);

  return (
    <>
      <PaginationList items={currentItems} />

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={prevPage}
        onNext={nextPage}
        onPageSelect={goToPage}
      />
    </>
  );
}
