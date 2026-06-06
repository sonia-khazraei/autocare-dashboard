import { Button, Select, Space, Modal, Group, Text } from "@mantine/core";
import { IconCalendarPlus } from "@tabler/icons-react";
import { DateTimePicker } from '@mantine/dates';
import { useForm } from "@mantine/form";
import { GetMyCars } from "../../lib/Util";

interface ModalProps {
    opened: boolean;
    onClose: () => void;
    serviceName: string;
    cost: number;
    duration: number;
}

export default function BookReservationModal({ opened, onClose, serviceName, cost, duration }: ModalProps) {
    const data = GetMyCars()
    const myCars = data.cars.map(c => ({ value: c.id, label: c.brand + " " + c.model + " " + c.year }));
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            carModel: '',
            ServiceType: serviceName,
            cost: cost,
            duration: duration,
            dateTime: '',
        },

    });
    return (
        <Modal opened={opened} onClose={onClose} title="Book Service">
            <form onSubmit={form.onSubmit((values) => console.log(values))} className="w-full h-full bg-white pt-2 p-6">
                <Group >
                    <Text fw={"bold"}>Service Name:</Text>
                    <Text>{serviceName}</Text>
                </Group>

                <Group>
                    <Text fw={"bold"}>Cost:</Text><Space w={52} />
                    <Text fw={"bold"} c={"green"}>${cost}</Text>
                </Group>
                <Group>
                    <Text fw={"bold"}>Duration:</Text>
                    <Space w={24} />
                    <Text>{`${duration} min`} </Text>
                </Group>
                <Space h={12} />

                <Select
                    label="Car Model"
                    placeholder="Pick Car Model"
                    data={myCars}
                    searchable
                    clearable
                    {...form.getInputProps('carModel')}
                />
                <Space h={12} />
                <DateTimePicker label="Pick date and time" placeholder="Pick date and time" {...form.getInputProps('dateTime')} />
                <Space h={24} />
                <Button leftSection={<IconCalendarPlus size={24} />} >Book Service</Button>
            </form>
        </Modal>
    )

}