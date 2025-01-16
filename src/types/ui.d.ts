declare module "ui" {
  import { ChartConfig } from "@/components/ui/chart";
  import { ReactElement, ReactNode } from "react";
  import { ChartData, ColorFulChartData } from "analysis";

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

  type Column<T> = { header: string; accessor: keyof T | string };

  interface ISides {
    sides: Array<side | sideSubMenu>;
    tools: Array<side>;
  }

  // table
  interface IBodyProps<T> {
    columns: Column<T>[];
    renderCell?: (item: T, column: string, index: number) => React.ReactNode;
    data: T[];
    events?: ITableEvents<T>;
  }

  interface IHeaderProps {
    columns: Column<T>[];
    events?: ITableEvents<T>;
  }

  interface ITableEvents<T> {
    onView?: (item: T) => void;
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
  }

  interface ITableProps<T> {
    columns: Column<T>[];
    renderCell?: (item: T, column: string, index: number) => React.ReactNode;
    data: T[];
    events?: ITableEvents<T>;
    caption?: string;
    pagination?: IPaginationProps;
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

  interface IDialogProps {
    title?: string;
    description?: string;
    children?: React.ReactNode;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    footer?: React.ReactNode;
  }

  interface IWarningDialogProps<T> {
    processDescription?: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit?: (item: T) => void;
    item?: T;
  }

  interface INames {
    id: number;
    name: string;
  }

  interface ChartProps<T = ChartData> {
    title: string;
    description: string;
    trend?: string;
    footer: string;
    dataKey?: string;
    nameKey?: string;
    chartData: T[];
    chartConfig: ChartConfig;
  }
}
