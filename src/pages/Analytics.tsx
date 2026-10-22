import { BarChart, PieChart } from "@mantine/charts";
import { Box, Card, Group, SegmentedControl, Space, Stack, Text } from "@mantine/core";
import { useMatches } from "@mantine/core";
import { useState } from "react";
import { BuildCategoryPieChart, BuildCostByCategoryChart, BuildPieChartByService, BuildPieChartByServiceYear, BuildPieChartCategoryByYear, GetCarsofReservations, GetReservationsWithDetails, GetYearsOfReservations } from "../lib/Util";

export default function Analytics() {
    const size = useMatches({
        base: 80,
        sm: 100,
        md: 140,
        lg: 160,
    });
    const width = useMatches({
        base: 80,
        sm: 100,
        md: 150,
        lg: 300,
    });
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

    return <div className="lg:h-full">
        <div className="lg:h-full px-2">
            <Space h={155} className="md:hidden" />
            <Stack align="center" className="lg:h-full" >
                <div className="w-full lg:w-11/12 mt-4 lg:mt-0 bg-white p-2 fixed top-[60px] z-2 md:relative md:top-0" >
                    <div className="flex flex-col lg:gap-2 lg:flex-row md:justify-center md:gap-6">
                        <div>
                            <SegmentedControl
                                value={selectedYear}
                                onChange={setSelectedYear}
                                data={years}
                            />
                        </div>
                        <div>
                            <SegmentedControl
                                value={selectedCar}
                                onChange={setSelectedCar}
                                data={myCars}
                            />
                        </div>
                        <div>
                            <SegmentedControl
                                value={pieType}
                                data={["percent", "value"]}
                                onChange={setPieType}
                            />
                        </div>
                    </div>
                </div>
                <Card className="w-full lg:h-full grow-1 lg:!w-11/12 justify-center items-center">
                    <BarChart data={barChartData} unit="$" h={200} mah={400} classNames={{ root: "lg:!h-full" }} series={[{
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
                <div className="w-full flex lg:w-11/12">
                    <div className="flex flex-col w-full xl:flex-row xl:justify-center gap-2">
                        <Group wrap="nowrap" className="grow-1 !justify-around lg:!justify-between!justify-around bg-white px-4">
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
                                <PieChart withLabels labelsType={pieType == "percent" ? "percent" : "value"} size={size} w={width} labelsPosition={"outside"}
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
                        <Group wrap="nowrap" className="grow-1 !justify-around lg:!justify-between bg-white lg:px-2">
                            <Card className="justify-center items-center">
                                <PieChart withLabels labelsPosition={"outside"} size={size} w={width} labelsType={pieType == "percent" ? "percent" : "value"}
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