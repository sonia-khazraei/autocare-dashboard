import { Text, Paper, Group, Stack, Badge, Image, Button } from '@mantine/core';
import { ConfirmModal } from '../modals/ConfirmModal';
import { useState } from 'react';

type ReservationProps = {
    id: string;
    carModel: string;
    plateNumber: string;
    serviceType: string;
    scheduledDate: string;
    cost: number;
    state: string;
    cancelReservation: (id: string) => void;
}

export default function Reservation({ carModel, plateNumber, serviceType, scheduledDate, cost, state, id, cancelReservation }: ReservationProps) {

    const cardStyle = state != "upcoming" ? "opacity-50" : ""
    const carImageName = carModel.startsWith("Toyota") ? "Toyota" : carModel.startsWith("BMW") ? "BMW" : "Hyundai"
    const imageName = `./assets/${serviceType.replaceAll(" ", "")}.png`

    const [opened, setOpened] = useState(false);


    return (
        <>
            <ConfirmModal
                opened={opened}
                onClose={() => setOpened(false)}
                onConfirm={() => {
                    cancelReservation(id)
                    setOpened(false);
                }}
                title="Cancel Reservations"
                message={`Are you sure you want to cancel ${serviceType} at ${scheduledDate} for ${carModel}?`}
                confirmLabel="Yes"
            />
            <Paper shadow="xs" p={"md"} className={cardStyle} >
                <Group align='start' >
                    <Stack>
                        <Image src={`./assets/${carImageName}.jfif`} w={48} h={40} />
                        <Image src={imageName} w={48} h={48} />
                    </Stack>
                    <Stack gap={"xs"} className='flex-grow'>
                        <Stack gap={0}>
                            <Text fw={"bold"} >{carModel}</Text>
                            <Text fz={"md"} >{plateNumber}</Text>
                        </Stack>
                        <Stack gap={0}>
                            <Text fz={"md"} >{serviceType}</Text>
                            <Text size='xs' c={"gray.6"}>{scheduledDate}</Text>
                        </Stack>
                        <Text py={2} px={8}  >{`$${cost}`}</Text>
                    </Stack>
                    <Group justify='center'>
                        <Badge size="lg" radius="md" bg={state == "cancelled" ? "red" : state == "upcoming" ? "green" : "blue"}>{state}</Badge>
                        {state == "upcoming" && <Button size='sm' radius="lg" onClick={() => setOpened(true)}>Cancel</Button>}
                    </Group>
                </Group>
            </Paper>
        </>
    );
}