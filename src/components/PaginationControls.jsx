import React from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PaginationControls() {
  const { pagination, filters, setPageFilter } = useOrderStore();
  const { currentPage, totalPages } = pagination;

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-center justify-between w-full px-1">
      
      {/* Informative text tracks (Hidden on phone viewports to maximize workspace) */}
      <span className="text-xs font-semibold opacity-60 hidden sm:inline-block">
        Showing page <span className="text-base-content font-bold">{currentPage}</span> of <span className="text-base-content font-bold">{totalPages}</span> volumes
      </span>

      {/* Action navigation toggle node chain */}
      <div className="join w-full sm:w-auto grid grid-cols-2 sm:flex">
        <button
          disabled={currentPage === 1}
          onClick={() => setPageFilter(currentPage - 1)}
          className="btn btn-sm btn-outline join-item gap-1 rounded-l-xl text-xs font-bold bg-base-100 disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setPageFilter(currentPage + 1)}
          className="btn btn-sm btn-outline join-item gap-1 rounded-r-xl text-xs font-bold bg-base-100 disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}