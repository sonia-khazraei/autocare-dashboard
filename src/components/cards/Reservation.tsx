import { Text, Paper, Group, Stack, Badge } from '@mantine/core';
import { IconCar } from '@tabler/icons-react'

type ReservationProps = {
    carModel: string;
    plateNumber: string;
    serviceType: string;
    serviceDate: string;
    cost: number;
    state: string;
}

export default function Reservation({ carModel, plateNumber, serviceType, serviceDate, cost, state }: ReservationProps) {

    const cardStyle = state != "upcoming" ? "opacity-50" : ""
    return (
        <>
            <Paper shadow="xs" p={"md"} className={cardStyle} >
                <Group >
                    <IconCar size={48} />
                    <Stack gap={"xs"} className='flex-grow'>
                        <Stack gap={0}>
                            <Text fw={"bold"} >{carModel}</Text>
                            <Text fz={"md"} >{plateNumber}</Text>
                        </Stack>
                        <Stack gap={0}>
                            <Text fz={"md"} >{serviceType}</Text>
                            <Text size='xs' c={"gray.6"}>{serviceDate}</Text>
                        </Stack>
                        <Text py={2} px={8}  >{`$${cost}`}</Text>
                        <Badge size="lg" radius="md" bg={state == "cancelled" ? "red" : state == "upcoming" ? "green" : "blue"}>{state}</Badge>
                    </Stack>
                </Group>
            </Paper>
        </>
    );
}