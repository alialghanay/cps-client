import { Pagination } from "@/components/ui/pagination";
import { IPaginationProps } from "ui";

const CPSPagination = ({
  count,
  page,
  setPage,
  countPerPage,
}: IPaginationProps) => {
  const totalPages = Math.ceil(count / countPerPage);

  const handlePageChange = (pageNumber: number) => {
    console.log("page:", pageNumber);
    setPage(pageNumber);
  };

  return (
    <Pagination
      dir="ltr"
      totalPages={totalPages}
      page={page}
      onPageChange={handlePageChange}
    />
  );
};

export default CPSPagination;
