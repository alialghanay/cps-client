import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { IBodyProps } from "ui";

const Body = <T,>({ columns, data, renderCell }: IBodyProps<T>) => {
  return (
    <TableBody>
      {data.length === 0 ? (
        <TableRow>
          <TableCell colSpan={5} align="center">
            لا توجد بيانات لعرضها
          </TableCell>
        </TableRow>
      ) : (
        data.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {columns.map((col, colIndex) => (
              <TableCell
                key={colIndex}
                className={`text-center border-t-3 border-white`}
              >
                {renderCell
                  ? renderCell(row, col.accessor as string)
                  : (row[col.accessor as keyof T] as React.ReactNode)}
              </TableCell>
            ))}
          </TableRow>
        ))
      )}
    </TableBody>
  );
};

export default Body;
