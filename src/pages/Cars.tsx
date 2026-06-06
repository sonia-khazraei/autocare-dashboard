import { Button, Stack, Modal, TextInput, Select, Space } from "@mantine/core";
import Car from "../components/cards/Car";
import { IconPlus } from '@tabler/icons-react'
import { useDisclosure } from '@mantine/hooks';
import { GetMyCars } from "../lib/Util";

export default function Cars() {
    const myCars = GetMyCars()
    const [opened, { open, close }] = useDisclosure(false);
    return (
        <>
            <Modal opened={opened} onClose={close} size="sm" title="Add New Car" centered >
                <Select
                    label="Car Model"
                    placeholder="Pick Car Model"
                    data={['Toyota', "Honda", "BMW"]}
                    searchable
                />
                <Space h={12} />
                <Select
                    label="Year"
                    placeholder="Pick value"
                    data={['2025', '2024', '2023', '2022']}
                    searchable
                />
                <Space h={12} />
                <TextInput
                    label="Plate Number"
                    placeholder="Plate Number"
                />
                <Space h={24} />
                <Button>Add</Button>

            </Modal>
            <Stack>
                {myCars.cars.map(c => <Car modelName={`${c.brand} ${c.model}`} modelYear={c.year}
                    plateNumber={c.plateNumber} totalService={c.totalServices} />)}
            </Stack>
            <Space h={24} />
            <Button leftSection={<IconPlus size={16} />} onClick={open} >Add New Car</Button>
        </>
    )
}