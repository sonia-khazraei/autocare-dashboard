import { Group, Card, Text, Image, Button, Space, Stack } from "@mantine/core";
import BookReservationModal from "../modals/BookReservationModal";
import { useState } from "react";

type serviceProps = {
    id: string;
    name: string;
    description: string;
    basePrice: number;
    discountPercentage: number;
    durationMinutes: number;
    category: string;
}

export default function Service(currentService: serviceProps) {
    const { name, description, basePrice, discountPercentage, durationMinutes, category } = currentService
    const [opened, setOpened] = useState(false);
    const imageName = `./assets/${name.replaceAll(" ", "")}.png`
    const finalPrice = basePrice - (basePrice * discountPercentage / 100)
    return (
        <div key={currentService.id}>
            <BookReservationModal opened={opened} onClose={() => setOpened(false)} service={currentService} cost={finalPrice} />
            <Card shadow="lg" padding="lg" radius="md" withBorder className="justify-between">
                <Group wrap="nowrap" justify="space-between">
                    <div>
                        <Text fw={"bold"}>Service Name:</Text>
                        <Text>{name}</Text>
                    </div>
                    <Image
                        src={imageName}
                        w={64}
                        h={64}
                        alt="Norway"
                        className="m-2"
                    />
                </Group>
                <Stack gap={0}>
                    <Text fw={"bold"}>Description:</Text>
                    <Text c={"gray.6"}>{description}</Text>
                </Stack>
                <Group>
                    <Text fw={"bold"}>Price:</Text><Space w={52} />
                    <Text td="line-through" c={"red"}>${basePrice}</Text>
                    <Text fw={"bold"} c={"green"}>${finalPrice}</Text>
                </Group>
                <Group>
                    <Text fw={"bold"}>Duration:</Text>
                    <Space w={24} />
                    <Text>{`${durationMinutes} min`} </Text>
                </Group>
                <Group>
                    <Text fw={"bold"}>Category:</Text>
                    <Space w={24} />
                    <Text>{category}</Text>
                </Group>
                <Space h={16} />
                <Button size="sm" onClick={() => setOpened(true)}>book</Button>
            </Card>
        </div>
    )
}