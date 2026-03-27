import { SimpleGrid, Text, Card, Button, Paper, Space } from "@mantine/core";
import CostAnalyticsCard from "../components/cards/CostAnalyticsCard";
import UpComingReservation from "../components/cards/UpcomingReservation";
import { Link } from "@tanstack/react-router";
export default function Dashboard() {
    return <div className="flex flex-col gap-4 h-full">
        <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }}>
            <CostAnalyticsCard title="Total Spend" cost={850} icon="dollar" />
            <CostAnalyticsCard title="Avg Cost Per Service" cost={95} icon="medium" />
            <CostAnalyticsCard title="Most Expensive Service" cost={110} serviceName="Full Service" icon="expensive" />
        </SimpleGrid>
        <div className="xl:flex w-full gap-4 grow" >
            <Card className="xl:w-3/5" ></Card>
            <Card className="xl:w-2/5"></Card>
        </div>
        <Paper shadow="xs" className="!flex flex-col  p-4">
            <Text fw={"bold"} c={'gray.7'}>Upcoming Services</Text>
            <Space h={12} />
            <SimpleGrid cols={{ base: 1, md: 2 }}>
                <UpComingReservation carModel="Toyota Corolla 2019" plateNumber="AB-123-CD" serviceType="Tire Rotation" serviceDate="2024" cost={24} />
                <UpComingReservation carModel="Honda 2019" plateNumber="AB-123-CD" serviceType="Tire Rotation" serviceDate="2024" cost={24} />
            </SimpleGrid>
            <Space h={12} />
            <div className="self-center md:flex gap-3">
                <Link to="/reservations"><Button w={300} >View All Reservations</Button></Link>
                <Space h={12} className="lg:hidden" />
                <Link to="/book"><Button w={300} >Book New Service</Button></Link>
            </div>
        </Paper>

    </div>
}