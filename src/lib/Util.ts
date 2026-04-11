import reservationsData from "../mocks/data/reservations.json";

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
