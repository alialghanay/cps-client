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
}: ITableProps<T>) => {
  return (
    <div>
      <Table>
        {caption && <TableCaption>{caption}</TableCaption>}
        <Header columns={columns} />
        <Body columns={columns} data={data} renderCell={renderCell} />
      </Table>
      <CPSPagination count={10} page={1} setPage={(t) => t} countPerPage={10} />
    </div>
  );
};

export default CPSTable;
