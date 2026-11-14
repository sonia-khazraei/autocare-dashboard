import { SimpleGrid } from "@mantine/core";
import Reservation from "../components/cards/Reservation";
import { GetReservationsWithDetails, DeleteReservationById } from "../lib/Util";
import { useState } from "react";

export default function Reservations() {
  const reservations = GetReservationsWithDetails();
  const [reservedItems, setReservedItems] = useState(reservations);

  function handleCancelReservation(reservationId: string) {
    DeleteReservationById(reservationId);
    const updatedReservations = GetReservationsWithDetails();
    setReservedItems(updatedReservations);
  }

  return (
    <>
      <SimpleGrid
        cols={{ base: 1, md: 3, xl: 4 }}
        verticalSpacing={{ base: "md", sm: "xl" }}
      >
        {reservedItems.map((r) => (
          <Reservation
            id={r.id}
            carModel={r.car.brand + " " + r.car.model + " " + r.car.year}
            plateNumber={r.car.plateNumber}
            serviceType={r.service.name}
            scheduledDate={r.scheduledDate}
            cost={r.service.basePrice}
            state={r.status}
            cancelReservation={handleCancelReservation}
          />
        ))}
      </SimpleGrid>
    </>
  );
}
