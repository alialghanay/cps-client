import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { IPaginationProps } from "ui";

const CPSPagination = ({
  count,
  page,
  setPage,
  countPerPage,
}: IPaginationProps) => {
  const totalPages = Math.ceil(count / countPerPage); // Calculate total pages

  const handlePrevious = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handlePageClick = (pageNumber: number) => {
    setPage(pageNumber);
  };

  return (
    <Pagination dir="ltr" totalPages={totalPages}>
      <PaginationContent>
        {/* Previous Button */}
        <PaginationItem>
          <PaginationPrevious onClick={handlePrevious} disabled={page === 1} />
        </PaginationItem>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1;

          if (
            pageNumber === 1 || // Always show the first page
            pageNumber === totalPages || // Always show the last page
            Math.abs(pageNumber - page) <= 1 // Show pages around the current page
          ) {
            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  isActive={page === pageNumber}
                  onClick={() => handlePageClick(pageNumber)}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            );
          }

          if (
            pageNumber === page - 2 || // Ellipsis before the current page
            pageNumber === page + 2 // Ellipsis after the current page
          ) {
            return (
              <PaginationItem key={`ellipsis-${pageNumber}`}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          return null;
        })}

        {/* Next Button */}
        <PaginationItem>
          <PaginationNext onClick={handleNext} disabled={page === totalPages} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default CPSPagination;
