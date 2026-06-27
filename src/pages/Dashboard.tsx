import { SimpleGrid, Text, Card, Button, Paper, Space, Group, Box } from "@mantine/core";
import { BarChart, PieChart } from "@mantine/charts"
import CostAnalyticsCard from "../components/cards/CostAnalyticsCard";
import UpComingReservation from "../components/cards/UpcomingReservation";
import { Link } from "@tanstack/react-router";
import {
    BuildCostByCategoryChart, BuildCategoryPieChart, GetAvgCostPerService, GetMostExpensiveService,
    GetReservationsWithDetails, GetTotalCost,
} from "../lib/Util";
export default function Dashboard() {

    const mostEspensive = GetMostExpensiveService()
    const avgCost = GetAvgCostPerService();
    const totalCost = GetTotalCost()
    const allReservations = GetReservationsWithDetails()
    const reservations = allReservations.filter(re => re.status != "upcoming")
    const upcomingReservation = allReservations.filter(r => r.status == "upcoming").slice(0, 2)

    const data = BuildCostByCategoryChart(reservations)
    const dataPie = BuildCategoryPieChart(reservations)



    return <div className="flex flex-col gap-4 h-full">
        <SimpleGrid cols={{ base: 1, lg: 3 }}>
            <CostAnalyticsCard title="Total Spend" cost={totalCost} icon="dollar" />
            <CostAnalyticsCard title="Avg Cost Per Service" cost={avgCost} icon="medium" />
            <CostAnalyticsCard title="Most Expensive Service" cost={Number(mostEspensive?.price)} serviceName={mostEspensive?.serviceId} icon="expensive" />
        </SimpleGrid>

        <div className="flex flex-col lg:grow-1">
            <div className="flex flex-col lg:grow-1 lg:flex-row w-full gap-4 xl:grow" >
                <Card className="w-full lg:grow-1 lg:!w-2/3 justify-center items-center">
                    <BarChart unit="$" data={data} mih={220} h={"100%"} series={[{
                        name: 'maintenance',
                        color: 'blue.3',
                    }, {
                        name: 'inspection',
                        color: 'red.3',
                    }, {
                        name: 'diagnostics',
                        color: 'orange.3',
                    }, {
                        name: 'repair',
                        color: 'green.3',
                    }]} dataKey={"name"} />
                    <Group className="bg-white p-2">
                        {dataPie.map((item) => (
                            <Group key={item.name} gap="xs" wrap="nowrap">
                                <Box
                                    w={12}
                                    h={12}
                                    bg={item.color}
                                    style={{ borderRadius: '50%' }}
                                />
                                <Text size="xs">
                                    {item.name}
                                </Text>
                            </Group>
                        ))}
                    </Group>
                </Card>
                <Card className="lg:!w-1/3 justify-center items-center">
                    <PieChart withLabels size={120} w={213} h={200} labelsPosition={"outside"} labelsType="value"
                        withLabelsLine={true} data={dataPie}
                        pieProps={{
                            onClick: (_, index) => {
                                const clickedItem = dataPie[index];
                                console.log(clickedItem.name)
                            },
                        }} />
                    <Group className="bg-white p-2">
                        {dataPie.map((item) => (
                            <div key={item.name} className="flex items-center gap-1"    >
                                <Box
                                    w={12}
                                    h={12}
                                    bg={item.color}
                                    style={{ borderRadius: '50%' }}
                                />
                                <Text size="xs">
                                    {item.name}
                                </Text>
                            </div>
                        ))}
                    </Group>
                </Card>
            </div>
        </div>

        <Paper shadow="xs" className="!flex flex-col  p-4">
            <Text fw={"bold"} c={'gray.7'}>Upcoming Services</Text>
            <Space h={12} />
            <SimpleGrid cols={{ base: 1, md: 2 }}>
                {upcomingReservation.map(ur => (
                    <UpComingReservation key={ur.id} carModel={ur.car.brand + " " + ur.car.model} plateNumber={ur.car.plateNumber} serviceType={ur.service.name} scheduledDate={ur.scheduledDate} cost={Number(ur.price)} />))}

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