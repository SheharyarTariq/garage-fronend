import { JSX, ReactNode } from "react";

export interface AdminLayoutProps {
  children: ReactNode;
}

export interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  itemsPerPage?: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  title?: string;
  loading?: boolean;
}

export interface TableColumn<T> {
  header: string | JSX.Element;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface Garage {
  id?: number;
  name: string;
  owner: string;
  type: string;
  services: string;
  status: string;
  [key: string]: unknown;
  
}

export interface User {
  id: number;
  first_name?: string;
  last_name?: string;
  fullName?: string;
  username?: string;
  email: string;
  role: string;
  is_admin?: boolean;
  vehiclesRegistered?: number | string;
  status: string;
  [key: string]: unknown;
  country: string;
  no_of_vehicles: null | number;
  no_of_workshops: null | number;

}

export interface Ad {
  id: number;
  name: string;
  image: string;
  views: number;
  timelineDaysLeft: number;
  duration_in_days: number;
  status: 'Active' | 'Inactive';
}
