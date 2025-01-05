import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { IHeaderProps } from "ui";

const Header = ({ columns }: IHeaderProps) => {
  return (
    <TableHeader>
      <TableRow>
        {columns.map((col, index) => (
          <TableHead key={index} className="text-center">
            {col.header}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
};

export default Header;
