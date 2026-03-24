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
            <Paper shadow="xs" p={"xs"} >
                <Group >
                    <IconCar size={48} />
                    <Stack gap={"xs"} className='flex-grow'>
                        <Stack gap={0}>
                            <Group>
                                <Text fw={"bold"} >{carModel}</Text>
                                <Text py={2} px={8}  >{`$${cost}`}</Text>
                            </Group>
                            <Text fz={"md"} >{plateNumber}</Text>
                        </Stack>
                        <Stack gap={0}>
                            <Text fz={"md"} >{serviceType}</Text>
                            <Text size='xs' c={"gray.6"}>{serviceDate}</Text>
                        </Stack>

                    </Stack>
                </Group>
            </Paper>
        </>
    );
}