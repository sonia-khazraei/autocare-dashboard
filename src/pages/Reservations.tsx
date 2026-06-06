import { SimpleGrid } from "@mantine/core";
import Reservation from "../components/cards/Reservation";
import { GetReservationsWithDetails } from "../lib/Util";

export default function Reservations() {

    const reservations = GetReservationsWithDetails()

    return (
        <>

            <SimpleGrid
                cols={{ base: 1, md: 3, xl: 4 }}
                // spacing={{ base: 10, sm: 'xl' }}
                verticalSpacing={{ base: 'md', sm: 'xl' }}
            >
                {reservations.map(r => (<Reservation carModel={r.car.brand + " " + r.car.model + " " + r.car.year}
                    plateNumber={r.car.plateNumber} serviceType={r.service.name}
                    scheduledDate={r.scheduledDate} cost={r.service.basePrice} state={r.status} />))}
            </SimpleGrid>
        </>
    )
}