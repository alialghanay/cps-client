declare module "ui" {
  import { ReactElement, ReactNode } from "react";

  // sides
  type side<T = any> = {
    title: string;
    url: string;
    icon: ForwardRefExoticComponent<T>;
  };

  type sideSubMenuItem = {
    title: string;
    url: string;
  };

  type sideSubMenu<T = any> = {
    title: string;
    items: sideSubMenuItem[];
    icon: ForwardRefExoticComponent<T>;
  };

  interface ISides {
    sides: Array<side | sideSubMenu>;
  }

  // table
  interface IBodyProps<T> {
    columns: { header: string; accessor: keyof T | string }[];
    renderCell?: (item: T, column: string) => React.ReactNode;
    data: T[];
  }

  interface IHeaderProps {
    columns: { header: string; accessor: keyof T | string }[];
  }

  interface ITableProps<T> {
    columns: { header: string; accessor: keyof T | string }[];
    renderCell?: (item: T, column: string) => React.ReactNode;
    data: T[];
    caption?: string;
  }

  interface IPaginationProps {
    count: number; // Total number of items
    setPage: (page: number) => void; // Function to update the current page
    page: number; // Current page
    countPerPage: number; // Number of items per page
  }

  interface ItitleProps {
    title: string;
  }
}
