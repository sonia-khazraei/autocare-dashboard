import { Text, Paper, Group, Stack, Image } from '@mantine/core';

type UpComingReservationProps = {
    carModel: string;
    plateNumber: string;
    serviceType: string;
    scheduledDate: string;
    cost: number
}

export default function UpComingReservation({ carModel, serviceType, scheduledDate, cost }: UpComingReservationProps) {
    const carImageName = carModel.startsWith("Toyota") ? "Toyota.jfif" : carModel.startsWith("BMW") ? "BMW.jfif" : "Hyundai.png"
    const imageName = `${serviceType.replaceAll(" ", "")}`
    return (
        <>
            <Paper shadow="xs" p={"xs"} className='w-full md:w-auto !bg-[#f5f5f5]' >
                <Group wrap='nowrap' >
                    <Image
                        src={`./assets/${carImageName}`}
                        w={64}
                        h={52}
                        alt="Norway"
                        className="m-2"
                    />
                    <Stack gap={0} className='flex-grow'>
                        <Stack gap={0}>
                            <Group wrap='nowrap'>
                                <Text fw={"bold whitespace-nowrap"} >{carModel}</Text>
                                <Text py={2} px={8} bg='blue.1' className='rounded-sm'  >{`$${cost}`}</Text>
                            </Group>
                        </Stack>
                        <Group>
                            <Stack gap={0}>
                                <Text fz={"md"} c={"gray.6"}>{serviceType}</Text>
                                <Text size='xs' c={"gray.5"}>{scheduledDate}</Text>
                            </Stack>
                            <Image
                                src={`./assets/${imageName}.png`}
                                w={32}
                                mah={32}
                                alt="Norway"
                                className="m-2"
                            />
                        </Group>

                    </Stack>
                </Group>
            </Paper>
        </>
    );
}