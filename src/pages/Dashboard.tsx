import { SimpleGrid, Stack, Card, Button, Group, Grid } from "@mantine/core";
import CostAnalyticsCard from "../components/cards/CostAnalyticsCard";
import UpComingReservation from "../components/cards/UpcomingReservation";
import { Link } from "@tanstack/react-router";

export default function Dashboard() {
    return <div className="flex flex-col gap-4 h-full">
        <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }}>
            <CostAnalyticsCard title="Total Spend" cost={850} />
            <CostAnalyticsCard title="Avg Cost Per Service" cost={95} />
            <CostAnalyticsCard title="Most Expensive Service" cost={110} serviceName="Full Service" />
        </SimpleGrid>
        <div className="flex w-full gap-4 grow" >
            <Card className="w-3/5" ></Card>
            <Card className="w-2/5"></Card>
        </div>
        <Group >
            <UpComingReservation carModel="Toyota Corolla 2019" plateNumber="AB-123-CD" serviceType="Tire Rotation" serviceDate="2024" cost={24} />
            <UpComingReservation carModel="Toyota Corolla 2019" plateNumber="AB-123-CD" serviceType="Tire Rotation" serviceDate="2024" cost={24} />
            <UpComingReservation carModel="Toyota Corolla 2019" plateNumber="AB-123-CD" serviceType="Tire Rotation" serviceDate="2024" cost={24} />
            <Stack className="grow">
                <Link to="/reservations"><Button className="!w-full">Show All Reservations</Button></Link>
                <Link to="/book" ><Button className="!w-full">Book a Service</Button></Link>
            </Stack>
        </Group>

    </div>
}