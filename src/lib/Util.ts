import reservationsData from "../mocks/data/reservations.json";
import carsData from "../mocks/data/my-cars.json";
import servicesData from "../mocks/data/services.json";

export function GetTotalCost() {
  const completedReservations = reservationsData.reservations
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
  const completedReservations = reservationsData.reservations
    .filter((r) => r.status == "completed")
    .map((r) => r.price);

  const sum = GetTotalCost();
  const average = sum / completedReservations.length;

  return average.toFixed(2);
}

export function GetMostExpensiveService() {
  const reservations = reservationsData.reservations.filter(
    (r) => r.status == "completed",
  );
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
  const carsById = new Map(carsData.cars.map((car) => [car.id, car]));

  const servicesById = new Map(
    servicesData.services.map((service) => [service.id, service]),
  );

  const reservations = reservationsData.reservations.map((reservation) => {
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
      car,
      service,
    };
  });

  return reservations.sort(
    (a, b) =>
      new Date(b.scheduledDate).getTime() - new Date(a.scheduledDate).getTime(),
  );
}
