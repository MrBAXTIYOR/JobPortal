import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const Pagination = ({ totalPages }: { totalPages: number }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        className={`p-2 rounded-lg ${currentPage === 1 ? 'text-gray-300' : 'hover:bg-gray-100'}`}
        onClick={handlePrevPage}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          className={`w-10 h-10 rounded-lg ${
            currentPage === index + 1
              ? 'bg-blue-600 text-white'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
          onClick={() => setCurrentPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}

      <button
        className={`p-2 rounded-lg ${currentPage === totalPages ? 'text-gray-300' : 'hover:bg-gray-100'}`}
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;
