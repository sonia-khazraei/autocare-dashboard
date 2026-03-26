import { Text, Paper, Group, Stack } from '@mantine/core';
import { IconCar } from '@tabler/icons-react'

type UpComingReservationProps = {
    carModel: string;
    plateNumber: string;
    serviceType: string;
    serviceDate: string;
    cost: number
}

export default function UpComingReservation({ carModel, plateNumber, serviceType, serviceDate, cost }: UpComingReservationProps) {

    return (
        <>
            <Paper shadow="xs" p={"xs"} className='w-full md:w-auto' >
                <Group wrap='nowrap' >
                    <IconCar size={48} className='text-gray-500' />
                    <Stack gap={0} className='flex-grow'>
                        <Stack gap={0}>
                            <Group wrap='nowrap'>
                                <Text fw={"bold whitespace-nowrap"} >{carModel}</Text>
                                <Text py={2} px={8} bg='blue.1' className='rounded-sm'  >{`$${cost}`}</Text>
                            </Group>
                            {/* <Text fz={"md"} >{plateNumber}</Text> */}
                        </Stack>
                        <Stack gap={0}>
                            <Text fz={"md"} c={"gray.6"}>{serviceType}</Text>
                            <Text size='xs' c={"gray.5"}>{serviceDate}</Text>
                        </Stack>

                    </Stack>
                </Group>
            </Paper>
        </>
    );
}