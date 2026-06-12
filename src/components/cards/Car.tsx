import { Text, Paper, Group, Stack, ActionIcon, Image } from '@mantine/core';
import { IconTrash, IconTool } from '@tabler/icons-react'
import { ConfirmModal } from '../modals/ConfirmModal';
import { useState } from 'react';
import { hasReservations } from '../../lib/Util';
import { notifications } from '@mantine/notifications';

type CarProps = {
    modelName: string;
    plateNumber: string;
    modelYear: number;
    totalService?: number;
    id: string;
    onDelete: (id: string) => void;
}

export default function Car({ modelName, plateNumber, modelYear, totalService = 0, id, onDelete }: CarProps) {
    const imageName = modelName.startsWith("Toyota") ? "Toyota.jfif" : modelName.startsWith("BMW") ? "BMW.jfif" : "Hyundai.png"
    const [opened, setOpened] = useState(false);
    return (
        <>
            <ConfirmModal
                opened={opened}
                onClose={() => setOpened(false)}
                onConfirm={() => {
                    onDelete(id)
                    setOpened(false);
                }}
                title="Delete Car"
                message={`Are you sure you want to delete '${modelName}' ?`}
                confirmLabel="Yes"
            />
            <Paper shadow="md" p={"md"} className="w-full lg:w-2/3" >
                <Group w={"100%"} wrap='nowrap'>
                    <Image src={`./assets/${imageName}`} w={modelName.startsWith("Hyundai") ? 100 : 70} />
                    <Stack gap={4} className='flex-grow'>
                        <Group justify={"space-between"} wrap='nowrap' >
                            <Text fw={"bold"} >{`${modelName} (${modelYear})`}</Text>

                        </Group>
                        <Text fz={"md"} c={"gray.7"} >{plateNumber}</Text>
                        <Group gap={2} wrap='nowrap' justify='space-between'>
                            <Group gap={1}>
                                <IconTool size={24} />
                                <Text size='xs' c={"gray.6"}>{`TotalService:  ${totalService}`}</Text>
                            </Group>
                            <Group wrap='nowrap' className=''>
                                {/* <Button size='sm'>Edit</Button> */}
                                <ActionIcon variant="subtle" color="red" aria-label="Delete Car" >
                                    <IconTrash onClick={() => {
                                        if (!hasReservations(id))
                                            setOpened(true)
                                        else notifications.show({
                                            color: "orange",
                                            title: "Cannot delete car",
                                            message: "This car has existing reservations.",
                                        })
                                    }} />
                                </ActionIcon>
                            </Group>
                        </Group>
                    </Stack>
                </Group>
            </Paper>
        </>

    );
}