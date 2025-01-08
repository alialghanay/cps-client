import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { IHeaderProps } from "ui";

const Header = ({ columns, events }: IHeaderProps) => {
  return (
    <TableHeader>
      <TableRow>
        {columns.map((col, index) => (
          <TableHead key={index} className="text-center ">
            {col.header}
          </TableHead>
        ))}
        {events && <TableHead className="text-center">العمليات</TableHead>}
      </TableRow>
    </TableHeader>
  );
};

export default Header;
