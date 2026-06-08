import { Button, Select, Space, Modal, Group, Text } from "@mantine/core";
import { IconCalendarPlus } from "@tabler/icons-react";
import { DateTimePicker } from '@mantine/dates';
import { useForm } from "@mantine/form";
import { GetMyCars, GetReservations, SaveReservations } from "../../lib/Util";
import type { Reservation, Service } from "../../types/global";

interface ModalProps {
    opened: boolean;
    onClose: () => void;
    service: Service;
    cost: number;
}

export default function BookReservationModal({ opened, onClose, cost, service }: ModalProps) {
    const data = GetMyCars()
    const myCars = data.map(c => ({ value: c.id, label: c.brand + " " + c.model + " " + c.year }));
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            carModel: '',
            serviceId: service.id,
            ServiceType: service.name,
            cost: cost,
            duration: service.durationMinutes,
            dateTime: '',
        },

    });

    const handleAddReservation = () => {

        const newReservation: Reservation = {
            id: crypto.randomUUID(),
            serviceId: form.values.serviceId,
            carId: form.values.carModel,
            scheduledDate: form.values.dateTime,
            price: form.values.cost.toString(),
            status: "upcoming",
            createdAt: new Date().toISOString().split('T')[0]

        };

        const reservations = GetReservations();
        const updatedReservations = [...reservations, newReservation]
        SaveReservations(updatedReservations);
        onClose()
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Book Service">
            <form onSubmit={form.onSubmit(() => handleAddReservation())} className="w-full h-full bg-white pt-2 p-6">
                <Group >
                    <Text fw={"bold"}>Service Name:</Text>
                    <Text>{service.name}</Text>
                </Group>

                <Group>
                    <Text fw={"bold"}>Cost:</Text><Space w={52} />
                    <Text fw={"bold"} c={"green"}>${cost}</Text>
                </Group>
                <Group>
                    <Text fw={"bold"}>Duration:</Text>
                    <Space w={24} />
                    <Text>{`${service.durationMinutes} min`} </Text>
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
                <DateTimePicker minDate={new Date()} label="Pick date and time" placeholder="Pick date and time" {...form.getInputProps('dateTime')} />
                <Space h={24} />
                <Button leftSection={<IconCalendarPlus size={24} />} type="submit">Book Service</Button>
            </form>
        </Modal>
    )

}