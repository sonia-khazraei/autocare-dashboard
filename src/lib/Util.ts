import reservationsData from "../mocks/data/reservations.json";
import carsData from "../mocks/data/my-cars.json";
import supportedCars from "../mocks/data/supported-cars.json";
import servicesData from "../mocks/data/services.json";
import type {
  ReservationDetails,
  GroupedReservationsByYear,
  YearModelCategoryData,
  PieChartByModel,
  PieChartData,
  Category,
  Car,
  Service,
  Reservation,
  BrandGroup,
  SelectItem,
} from "../types/global";

export function SeedDatabase() {
  if (!localStorage.getItem("cars")) {
    localStorage.setItem("cars", JSON.stringify(carsData.cars));
  }

  if (!localStorage.getItem("supported-cars")) {
    localStorage.setItem("supported-cars", JSON.stringify(supportedCars));
  }

  if (!localStorage.getItem("services")) {
    localStorage.setItem("services", JSON.stringify(servicesData.services));
  }

  if (!localStorage.getItem("reservations")) {
    localStorage.setItem(
      "reservations",
      JSON.stringify(reservationsData.reservations),
    );
  }
}

export function hasReservations(carId: string): boolean {
  const reservations = GetReservations();
  return reservations.some((reservation) => reservation.carId === carId);
}

export function GetMyCars() {
  const data = JSON.parse(localStorage.getItem("cars") ?? "[]");
  const reservations = GetReservations();
  const updatedCars = data.map((car: Car) => ({
    ...car,
    totalServices: reservations.filter(
      (reservation) =>
        reservation.carId === car.id && reservation.status !== "completed",
    ).length,
  }));
  return updatedCars as Car[];
}

export function GetServices() {
  const data = JSON.parse(localStorage.getItem("services") ?? "[]");
  return data as Service[];
}

export function GetReservations() {
  const data = JSON.parse(localStorage.getItem("reservations") ?? "[]");
  return data as Reservation[];
}

export function GetSupportedCars() {
  const data = JSON.parse(localStorage.getItem("supported-cars") ?? "[]");
  return data as BrandGroup[];
}

export function SaveCars(cars: Car[]) {
  localStorage.setItem("cars", JSON.stringify(cars));
}

export function SaveReservations(reservations: Reservation[]) {
  localStorage.setItem("reservations", JSON.stringify(reservations));
}

export function GetTotalCost() {
  const reservations = GetReservations();
  const completedReservations = reservations
    .filter((r) => r.status == "completed")
    .map((r) => r.price);

  if (completedReservations.length === 0) {
    return 0;
  }

  let sum = 0;
  for (const price of completedReservations) {
    sum = sum + parseFloat(price);
  }
  return sum;
}

export function GetAvgCostPerService() {
  const reservations = GetReservations();
  const completedReservations = reservations
    .filter((r) => r.status == "completed")
    .map((r) => r.price);

  const sum = GetTotalCost();
  const average = sum / completedReservations.length;

  return Number(average.toFixed(2));
}

export function GetTotalService(carId: string) {
  const reservations = GetReservations();
  const completedReservations = reservations.filter((r) => r.carId == carId);

  return completedReservations.length;
}

export function GetMostExpensiveService() {
  const data = GetReservations();
  const reservations = data.filter((r) => r.status == "completed");
  if (!reservations || reservations.length === 0) {
    return null;
  }

  let mostExpensiveReservation = null;
  let maxPrice = -1;
  for (const reservation of reservations) {
    const currentPrice = parseFloat(reservation.price);

    if (!isNaN(currentPrice) && currentPrice > maxPrice) {
      maxPrice = currentPrice;
      mostExpensiveReservation = reservation;
    }
  }

  return mostExpensiveReservation;
}

export function GetReservationsWithDetails() {
  const cars = GetMyCars();
  const services = GetServices();
  const reservations = GetReservations();

  const carsById = new Map(cars.map((car) => [car.id, car]));

  const servicesById = new Map(
    services.map((service) => [service.id, service]),
  );

  const reservationsWithDetails = reservations.map((reservation) => {
    const car = carsById.get(reservation.carId);
    const service = servicesById.get(reservation.serviceId);
    if (!car) {
      throw new Error(
        `Invalid reservation ${reservation.id}: car ${reservation.carId} not found`,
      );
    }
    if (!service) {
      throw new Error(
        `Invalid reservation ${reservation.id}: service ${reservation.serviceId} not found`,
      );
    }
    return {
      ...reservation,
      car: car,
      service: service,
    };
  });

  return reservationsWithDetails.sort(
    (a, b) =>
      new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime(),
  );
}

export function GroupReservationsByYear(
  reservations: ReservationDetails[],
): GroupedReservationsByYear[] {
  const grouped = reservations.reduce<Record<string, ReservationDetails[]>>(
    (acc, reservation) => {
      const year = new Date(reservation.scheduledDate).getFullYear().toString();

      if (!acc[year]) {
        acc[year] = [];
      }

      acc[year].push(reservation);

      return acc;
    },
    {},
  );

  return Object.entries(grouped)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([year, reservations]) => ({
      year,
      reservations,
    }));
}

export function GetYearsOfReservations(reservations: ReservationDetails[]) {
  const years = reservations.map((res) =>
    new Date(res.scheduledDate).getFullYear().toString(),
  );
  return [...new Set(years), "All Years"].reverse();
}

export function GetCarsofReservations() {
  const cars = GetMyCars().map((car: Car) => car.brand + "-" + car.model);
  return ["All Cars", ...cars];
}

export function BuildCostByCategoryChart(
  reservations: ReservationDetails[],
): any[] {
  const grouped: Record<string, any> = {};

  for (const r of reservations) {
    const year = new Date(r.scheduledDate).getFullYear().toString();
    const category = r.service.category;
    const cost = Number(r.price);

    // init year bucket
    if (!grouped[year]) {
      grouped[year] = {
        name: year,
        maintenance: 0,
        inspection: 0,
        diagnostics: 0,
        repair: 0,
      };
    }

    grouped[year][category] += cost;
  }

  return Object.values(grouped).sort((a, b) => Number(a.name) - Number(b.name));
}

export function BuildNestedCostByYearModel(
  reservations: ReservationDetails[],
): YearModelCategoryData[] {
  const grouped: Record<string, YearModelCategoryData> = {};

  for (const r of reservations) {
    const year = new Date(r.scheduledDate).getFullYear().toString();
    const model = r.car.brand + "-" + r.car.model;
    const category = r.service.category;
    const cost = Number(r.price);

    // init year
    if (!grouped[year]) {
      grouped[year] = {
        name: year,
        data: {},
      };
    }

    // init model
    if (!grouped[year].data[model]) {
      grouped[year].data[model] = {
        maintenance: 0,
        inspection: 0,
        diagnostics: 0,
        repair: 0,
      };
    }

    // accumulate
    grouped[year].data[model][category] += cost;
  }

  return Object.values(grouped).sort((a, b) => Number(a.name) - Number(b.name));
}

export function BuildPieChartCategoryByYear(
  reservations: ReservationDetails[],
): PieChartByModel {
  const result: Record<string, Record<Category, number>> = {};

  for (const r of reservations) {
    const year = new Date(r.scheduledDate).getFullYear().toString();
    const category = r.service.category as Category;
    const cost = Number(r.price);

    if (!result[year]) {
      result[year] = {
        maintenance: 0,
        inspection: 0,
        diagnostics: 0,
        repair: 0,
      };
    }

    result[year][category] += cost;
  }

  // convert to pie chart format
  const output: PieChartByModel = {};

  for (const model in result) {
    output[model] = Object.entries(result[model]).map(([name, value]) => ({
      name: name as Category,
      value,
      color: categoryColors[name as Category],
    }));
  }

  return output;
}

export function BuildPieChartByService(
  reservations: ReservationDetails[],
): PieChartData[] {
  const totals: Record<string, number> = {};

  for (const r of reservations) {
    const serviceName = r.service.name;
    const cost = Number(r.price);

    if (!totals[serviceName]) {
      totals[serviceName] = 0;
    }

    totals[serviceName] += cost;
  }

  return Object.entries(totals)
    .map(([name, value]) => ({
      name: name as Category,
      value,
      color: serviceColors[name],
    }))
    .sort((a, b) => b.value - a.value); // optional: biggest first
}

export function BuildPieChartByServiceYear(
  reservations: ReservationDetails[],
  year: number,
) {
  return BuildPieChartByService(
    reservations.filter(
      (r) => new Date(r.scheduledDate).getFullYear() === year,
    ),
  );
}

export function BuildPieChartByServiceModel(
  reservations: ReservationDetails[],
  model: string,
) {
  return BuildPieChartByService(
    reservations.filter((r) => r.car.model === model),
  );
}

const categoryColors: Record<Category, string> = {
  maintenance: "blue.3",
  inspection: "red.3",
  diagnostics: "orange.3",
  repair: "green.4",
};

const serviceColors: Record<string, string> = {
  "Full Service": "blue.3",
  "Oil Change": "red.3",
  "Engine Diagnostics": "green.3",
  "Battery Replacement": "orange.3",
  "Wheel Alignment": "grape.3",
  "Tire Rotation": "cyan.3",
  "Brake Inspection": "gray.3",
  "Air Filter Replacement": "yellow.3",
};

export function BuildCategoryPieChart(
  reservations: ReservationDetails[],
): PieChartData[] {
  const totals: Record<Category, number> = {
    maintenance: 0,
    inspection: 0,
    diagnostics: 0,
    repair: 0,
  };

  for (const reservation of reservations) {
    const category = reservation.service.category as Category;
    totals[category] += Number(reservation.price);
  }

  return Object.entries(totals).map(([name, value]) => ({
    name: name as Category,
    value,
    color: categoryColors[name as Category],
  }));
}

export function GetCarModles(): SelectItem[] {
  const data = GetSupportedCars();
  return data.flatMap((brand) =>
    brand.models.map((model) => {
      const value = `${brand.brand}-${model.name}`
        .toLowerCase()
        .replace(/\s+/g, "-");

      return {
        value,
        label: `${brand.brand} ${model.name}`,
      };
    }),
  );
}

export function DeleteCarById(carId: string): Car[] {
  const data = localStorage.getItem("cars");

  if (!data) return [];

  let cars: Car[] = [];

  try {
    cars = JSON.parse(data) as Car[];
  } catch {
    return [];
  }

  const updatedCars = cars.filter((car) => car.id !== carId);

  localStorage.setItem("cars", JSON.stringify(updatedCars));

  return updatedCars;
}

export function DeleteReservationById(id: string): ReservationDetails[] {
  const data = localStorage.getItem("reservations");

  if (!data) return [];

  let reservations: ReservationDetails[] = [];

  try {
    reservations = JSON.parse(data) as ReservationDetails[];
  } catch {
    return [];
  }

  const updatedReservations = reservations.filter((res) => res.id !== id);

  localStorage.setItem("reservations", JSON.stringify(updatedReservations));

  return updatedReservations;
}
