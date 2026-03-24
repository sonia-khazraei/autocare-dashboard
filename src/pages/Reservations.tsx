import { SimpleGrid, SegmentedControl } from "@mantine/core";
import Reservation from "../components/cards/Reservation";
import reservationsData from "../mocks/data/reservations.json"
import carsData from "../mocks/data/my-cars.json";
import servicesData from "../mocks/data/services.json"

export function getReservationsWithDetails() {
    const carsById = new Map(
        carsData.cars.map((car) => [car.id, car])
    );

    const servicesById = new Map(
        servicesData.services.map((service) => [service.id, service])
    );

    const reservations = reservationsData.reservations.map((reservation) => {
        const car = carsById.get(reservation.carId);
        const service = servicesById.get(reservation.serviceId);
        if (!car) {
            throw new Error(
                `Invalid reservation ${reservation.id}: car ${reservation.carId} not found`
            );
        }
        if (!service) {
            throw new Error(
                `Invalid reservation ${reservation.id}: service ${reservation.serviceId} not found`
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
            new Date(b.scheduledDate).getTime() -
            new Date(a.scheduledDate).getTime()
    );
}
export default function Reservations() {

    const reservations = getReservationsWithDetails()

    return (
        <>
           
            <SimpleGrid
                cols={{ base: 1, md: 3, xl: 4 }}
                // spacing={{ base: 10, sm: 'xl' }}
                verticalSpacing={{ base: 'md', sm: 'xl' }}
            >
                {reservations.map(r => (<Reservation carModel={r.car.brand + " " + r.car.model + " " + r.car.year}
                    plateNumber={r.car.plateNumber} serviceType={r.service.name}
                    serviceDate={r.scheduledDate} cost={r.service.basePrice} state={r.status} />))}
            </SimpleGrid>
        </>
    )
}