import type { ReactNode } from "react";

export type WithChildren = {
  children: ReactNode;
};

export type ReservationProps = {
  carModel: string;
  plateNumber: string;
  serviceType: string;
  scheduledDate: string;
  cost: number;
  state: string;
};

export type Reservation = {
  id: string;
  carId: string;
  serviceId: string;
  scheduledDate: string;
  status: string;
  price: string;
  createdAt: string;
};

export type Car = {
  id: string;
  brand: string;
  model: string;
  year: number;
  plateNumber: string;
  engineType: string;
  mileage: number;
  color: string;
  createdAt: string;
  totalServices?: number;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  discountPercentage: number;
  durationMinutes: number;
  category: string;
};

export type Category = "maintenance" | "inspection" | "diagnostics" | "repair";

export type PieChartData = {
  name: Category;
  value: number;
  color: string;
};

export type PieChartByModel = Record<string, PieChartData[]>;

export type YearModelCategoryData = {
  name: string;
  data: Record<string, Record<string, number>>;
};

export type GroupedReservationsByYear = {
  year: string;
  reservations: ReservationDetails[];
};

export type ReservationDetails = Reservation & {
  car: Car;
  service: Service;
};

export type Model = {
  name: string;
};

export type BrandGroup = {
  brand: string;
  models: Model[];
};

export type SelectItem = {
  value: string;
  label: string;
};
