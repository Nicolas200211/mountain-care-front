import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-12 w-full">
      {}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all duration-300 ${
          currentPage === 1
            ? 'bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/5 text-gray-300 dark:text-gray-600 cursor-not-allowed'
            : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
        }`}
        aria-label="Página anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }).map((_, index) => {
          const page = index + 1;
          const isActive = page === currentPage;
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl font-mono text-sm font-semibold border transition-all duration-300 ${
                isActive
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                  : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      {}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all duration-300 ${
          currentPage === totalPages
            ? 'bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/5 text-gray-300 dark:text-gray-600 cursor-not-allowed'
            : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
        }`}
        aria-label="Página siguiente"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};
