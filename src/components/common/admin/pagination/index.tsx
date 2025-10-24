import { PaginationProps } from "@/lib/types/admin";
import Image from "next/image";

const startEllipsis = (currentPage: number, totalPages: number) => {
  return currentPage > 4 && totalPages > 7;
};

const endEllipsis = (currentPage: number, totalPages: number) => {
  return currentPage < totalPages - 3 && totalPages > 7;
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);
    if (currentPage <= 3) {
      endPage = Math.min(5, totalPages);
    }
    if (currentPage > totalPages - 2) {
      startPage = Math.max(1, totalPages - 4);
    }
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <nav className="flex justify-center items-center gap-1 sm:gap-2.5 select-none" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`flex justify-center items-center w-6.5 h-6 rounded border border-PlatinumGray ${currentPage === 1 ? "bg-Whitesmoke/50 cursor-not-allowed" : "bg-Whitesmoke" }`}
        aria-label="Previous page"
      >
        <Image src="/assets/admin/dashboard/right.svg" alt="Next page" width={8} height={12} className="rotate-180"/>
      </button>

      {startEllipsis(currentPage, totalPages) && (
        <>
          <button onClick={() => onPageChange(1)} className="flex justify-center items-center w-6.5 h-6 rounded border border-PlatinumGray bg-Whitesmoke text-xs">
            1
          </button>
          <Image className="p-1" src="/assets/admin/dashboard/ellipsis.svg" alt="" width={20} height={12} />
        </>
      )}

      {pageNumbers.map((pageNum) => (
        <button
          key={pageNum}
          onClick={() => onPageChange(pageNum)}
          aria-current={pageNum === currentPage ? "page" : undefined}
          className={`flex justify-center items-center w-6.5 h-6 rounded border border-PlatinumGray text-xs ${pageNum === currentPage ? "bg-Primary text-white cursor-default" : "bg-Whitesmoke"}`}
        >
          {pageNum}
        </button>
      ))}

      {endEllipsis(currentPage, totalPages) && (
        <>
          <Image className="p-1" src="/assets/admin/dashboard/ellipsis.svg" alt="" width={20} height={12} />
          <button onClick={() => onPageChange(totalPages)} className="flex justify-center items-center w-6.5 h-6 rounded border border-PlatinumGray bg-Whitesmoke text-xs">
            {totalPages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`flex justify-center items-center w-6.5 h-6 rounded border border-PlatinumGray ${currentPage === totalPages ? "bg-Whitesmoke/50 cursor-not-allowed" : "bg-Whitesmoke" }`}
        aria-label="Next page"
      >
        <Image src="/assets/admin/dashboard/right.svg" alt="Next page" width={8} height={12} />
      </button>
    </nav>
  );
};

export default Pagination;
