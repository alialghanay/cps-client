import { Table, TableCaption } from "@/components/ui/table";
import Header from "./header";
import Body from "./body";
import { ITableProps } from "ui";
import { Pagination } from "../pagination";
import CPSPagination from "./pagination";

const CPSTable = <T,>({
  columns,
  data,
  renderCell,
  caption,
  pagination,
  events,
}: ITableProps<T>) => {
  return (
    <div className="bg-white shadow-lg rounded-lg mx-4 flex flex-col justify-between items-center min-h-96">
      <Table>
        {caption && <TableCaption>{caption}</TableCaption>}
        <Header columns={columns} events={events} />
        <Body
          columns={columns}
          data={data}
          renderCell={renderCell}
          events={events}
        />
      </Table>
      {pagination && (
        <CPSPagination
          count={pagination.count}
          countPerPage={pagination.countPerPage}
          page={pagination.page}
          setPage={pagination.setPage}
        />
      )}
    </div>
  );
};

export default CPSTable;
