import { Group, Card, Text, Image, SimpleGrid, Button, Space, Stack } from "@mantine/core";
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

export default function Service({ name, description, basePrice, discountPercentage, durationMinutes, category }: serviceProps) {

    const [opened, setOpened] = useState(false);

    const finalPrice = basePrice - (basePrice * discountPercentage / 100)
    return (
        <>
            <BookReservationModal opened={opened} onClose={() => setOpened(false)} serviceName={name} cost={finalPrice} duration={durationMinutes} />
            <Card shadow="lg" padding="lg" radius="md" withBorder className="justify-between">
                <Card.Section className="flex">
                    <Image
                        src="./vite.svg"
                        height={60}
                        width={60}
                        className="!w-1/2"
                        alt="Norway"
                    />
                </Card.Section>
                <SimpleGrid color="">

                </SimpleGrid>
                <Group >
                    <Text fw={"bold"}>Service Name:</Text>
                    <Text>{name}</Text>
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
        </>
    )
}