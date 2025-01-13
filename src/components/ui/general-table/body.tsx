import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { IBodyProps } from "ui";
import { Button } from "../button";
import { Eye, Pencil, Trash } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const Body = <T,>({ columns, data, renderCell, events }: IBodyProps<T>) => {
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
                  ? renderCell(row, col.accessor as string, rowIndex)
                  : (row[col.accessor as keyof T] as React.ReactNode)}
              </TableCell>
            ))}
            {events && (
              <TableCell className="flex justify-center items-center gap-2 text-center border-t-3 border-white">
                {events.onView && (
                  <Button
                    variant="default"
                    size="icon"
                    onClick={() => events.onView && events.onView(row)}
                  >
                    <Eye />
                  </Button>
                )}
                {events.onEdit && (
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => events.onEdit && events.onEdit(row)}
                  >
                    <Pencil />
                  </Button>
                )}
                {events.onDelete && (
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => events.onDelete && events.onDelete(row)}
                  >
                    <Trash />
                  </Button>
                )}
              </TableCell>
            )}
          </TableRow>
        ))
      )}
    </TableBody>
  );
};

export default Body;
