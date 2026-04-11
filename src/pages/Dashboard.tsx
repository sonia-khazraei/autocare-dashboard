import { SimpleGrid, Text, Card, Button, Paper, Space } from "@mantine/core";
import { BarChart, PieChart } from "@mantine/charts"
import CostAnalyticsCard from "../components/cards/CostAnalyticsCard";
import UpComingReservation from "../components/cards/UpcomingReservation";
import { Link } from "@tanstack/react-router";
import { GetAvgCostPerService, GetMostExpensiveService, GetTotalCost } from "../lib/Util";
export default function Dashboard() {

    const mostEspensive = GetMostExpensiveService()
    const avgCost = GetAvgCostPerService();
    const totalCost = GetTotalCost()
    const data = [
        { name: 'Jan', maintenance: 4000, inspection: 2400, diagnostics: 3400, repair: 1200 },
        { name: 'Feb', maintenance: 3000, inspection: 1398, diagnostics: 3400, repair: 2300 },
        { name: 'Mar', maintenance: 2000, inspection: 9800, diagnostics: 3400, repair: 1700 },
        { name: 'Apr', maintenance: 2780, inspection: 3908, diagnostics: 3400, repair: 3400 },
        { name: 'May', maintenance: 1890, inspection: 4800, diagnostics: 3400, repair: 0 },
        { name: 'Jun', maintenance: 2390, inspection: 3800, diagnostics: 3400, repair: 300 },
        { name: 'jul', maintenance: 2780, inspection: 3908, diagnostics: 3400, repair: 700 },
        { name: 'Aug', maintenance: 1890, inspection: 4800, diagnostics: 3400, repair: 1800 },
        { name: 'Sep', maintenance: 2390, inspection: 3800, diagnostics: 3400, repair: 4500 },
    ];

    return <div className="flex flex-col gap-4 h-full">
        <SimpleGrid cols={{ base: 1, lg: 3 }}>
            <CostAnalyticsCard title="Total Spend" cost={totalCost} icon="dollar" />
            <CostAnalyticsCard title="Avg Cost Per Service" cost={avgCost} icon="medium" />
            <CostAnalyticsCard title="Most Expensive Service" cost={mostEspensive?.price} serviceName={mostEspensive?.serviceId} icon="expensive" />
        </SimpleGrid>
        <div className="flex flex-col md:flex-row w-full gap-4 xl:grow" >
            <Card className="w-full md:!w-2/3 justify-center items-center">
                <BarChart data={data} h={250} classNames={{ root: "" }} series={[{
                    name: 'maintenance',
                    color: 'blue.3',
                }, {
                    name: 'inspection',
                    color: 'gray.3',
                }, {
                    name: 'diagnostics',
                    color: 'orange.3',
                }, , {
                    name: 'repair',
                    color: 'green.3',
                }]} dataKey={"name"} />
            </Card>
            <Card className="md:!w-1/3 justify-center items-center">
                <PieChart className="" size={200} withLabels labelsPosition={"inside"} withLabelsLine={false} withTooltip data={[
                    { name: "maintenance", value: 4100, color: "blue.3" },
                    { name: "inspection", value: 2000, color: "orange.3" },
                    { name: "diagnostics", value: 1400, color: "gray.3" },
                    { name: "repair", value: 3500, color: "green.4" }
                ]} />
            </Card>
        </div>
        <Paper shadow="xs" className="!flex flex-col  p-4">
            <Text fw={"bold"} c={'gray.7'}>Upcoming Services</Text>
            <Space h={12} />
            <SimpleGrid cols={{ base: 1, md: 2 }}>
                <UpComingReservation carModel="Toyota Corolla 2019" plateNumber="AB-123-CD" serviceType="Tire Rotation" serviceDate="2024" cost={24} />
                <UpComingReservation carModel="Honda 2019" plateNumber="AB-123-CD" serviceType="Oil Change" serviceDate="2024" cost={24} />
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