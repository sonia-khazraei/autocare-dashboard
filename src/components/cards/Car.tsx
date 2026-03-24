import { Text, Paper, Group, Stack, Button, ActionIcon } from '@mantine/core';
import { IconCar, IconTrash, IconTool } from '@tabler/icons-react'

type CarProps = {
    modelName: string;
    plateNumber: string;
    modelYear: number;
    totalService?: number;

}

export default function Car({ modelName, plateNumber, modelYear, totalService = 0 }: CarProps) {
    return (
        <Paper shadow="md" p={"md"} >
            <Group w={"100%"}>
                <IconCar size={48} />
                <Stack gap={4} className='flex-grow'>
                    <Group justify={"space-between"} >
                        <Text fw={"bold"} >{`${modelName} (${modelYear})`}</Text>
                        <Group>
                            <Button size='sm'>Edit</Button>
                            <ActionIcon variant="subtle" color="red" aria-label="Delete Car" >
                                <IconTrash />
                            </ActionIcon>
                        </Group>
                    </Group>
                    <Text fz={"md"} c={"gray.7"} >{plateNumber}</Text>
                    <Group gap={2}>
                        <IconTool size={24} />
                        <Text size='xs' c={"gray.6"}>{`TotalService:  ${totalService}`}</Text>
                    </Group>
                </Stack>
            </Group>
        </Paper>
    );
}