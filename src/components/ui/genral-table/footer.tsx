import { TableCell, TableFooter, TableRow } from "../table";

interface IFooterProps {}
// to complate later
const Footer = () => {
  return (
    <TableFooter>
      <TableRow>
        <TableCell colSpan={3}>Total</TableCell>
        <TableCell className="text-right">$2,500.00</TableCell>
      </TableRow>
    </TableFooter>
  );
};

export default Footer;
