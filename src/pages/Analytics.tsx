import { BarChart, PieChart } from "@mantine/charts";
import { Box, Card, Group, SegmentedControl, Space, Stack, Text } from "@mantine/core";
import { useState } from "react";
import { BuildCategoryPieChart, BuildCostByCategoryChart, BuildPieChartByService, BuildPieChartByServiceYear, BuildPieChartCategoryByYear, GetCarsofReservations, GetReservationsWithDetails, GetYearsOfReservations } from "../lib/Util";

export default function Analytics() {
    const [selectedYear, setSelectedYear] = useState('All Years');
    const [selectedCar, setSelectedCar] = useState('All Cars');
    const [pieType, setPieType] = useState("percent")

    const reservations = GetReservationsWithDetails().filter(re => re.status != "upcoming")
    const years = GetYearsOfReservations(reservations)
    const myCars = GetCarsofReservations();

    let reservationData = reservations.filter(r => selectedCar == "All Cars" || r.car.brand + "-" + r.car.model == selectedCar)
    const barChartData = BuildCostByCategoryChart(reservationData)
        .filter(r => selectedYear == "All Years" || r.name == selectedYear)

    const dataPie = selectedYear != "All Years" ? BuildPieChartCategoryByYear(reservationData)[selectedYear] : BuildCategoryPieChart(reservationData)

    const serviceData = selectedYear != "All Years" ? BuildPieChartByServiceYear(reservationData, Number(selectedYear)) : BuildPieChartByService(reservationData)

    return <div>
        <div className="px-2">
            <Space h={90} className="md:hidden" />
            <Stack align="center" >
                <div className="bg-white p-2 fixed top-[60px] z-2 md:relative md:top-0" >
                    <Group>
                        <div>
                            <SegmentedControl
                                value={selectedYear}
                                onChange={setSelectedYear}
                                data={years}
                            />
                        </div>
                        <Space h={8} />
                        <div>
                            <SegmentedControl
                                value={selectedCar}
                                onChange={setSelectedCar}
                                data={myCars}
                            />
                        </div>
                        <SegmentedControl
                            value={pieType}
                            data={["percent", "value"]}
                            onChange={setPieType}
                        />
                    </Group>
                </div>
                <Card className="w-full lg:!w-3/4 justify-center items-center">
                    <BarChart data={barChartData} unit="$" h={180} series={[{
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
                <div>
                    <div className="flex flex-col lg:flex-row lg:justify-between gap-2">
                        <Group wrap="nowrap" justify="space-between">
                            <Stack className="p-2" gap={4}>
                                <Text fw={"bold"} c={"gray"} >Costs by Categories</Text>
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
                            </Stack>
                            <Card className=" justify-center items-center">
                                <PieChart withLabels labelsType={pieType == "percent" ? "percent" : "value"} size={120} w={180} h={180} labelsPosition={"outside"}
                                    withLabelsLine={true} data={dataPie}
                                    pieProps={{
                                        onClick: (_, index) => {
                                            const clickedItem = dataPie[index];
                                            console.log(clickedItem.name)
                                        },
                                    }} />

                            </Card>
                        </Group>
                        <Space h={8} />
                        <Group wrap="nowrap" justify="space-between">
                            <Card className=" justify-center items-center">
                                <PieChart withLabels size={120} w={180} h={180} labelsPosition={"outside"} labelsType={pieType == "percent" ? "percent" : "value"}
                                    withLabelsLine={true} data={serviceData}
                                    pieProps={{
                                        onClick: (_, index) => {
                                            const clickedItem = serviceData[index];
                                            console.log(clickedItem.name)
                                        },
                                    }} />

                            </Card>
                            <Stack className=" p-2" gap={4}>
                                <Text fw={"bold"} c={"gray"} >Costs by Services</Text>
                                {serviceData.map((item) => (
                                    <div key={item.name} className="flex items-center gap-1"    >
                                        <Box
                                            w={12}
                                            h={12}
                                            bg={item.color}
                                            style={{ borderRadius: '50%' }}
                                        />
                                        <Text size="xs"  >
                                            {item.name}
                                        </Text>
                                    </div>
                                ))}
                            </Stack>
                        </Group>
                    </div>
                </div>

            </Stack>
        </div>
    </div>
}