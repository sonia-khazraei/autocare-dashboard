import { Group, Paper, Stack, Text, Image } from "@mantine/core";

type CostAnalyticsProps = {
    title: string;
    cost: number;
    serviceName?: string;
    icon: String;
}

export default function CostAnalyticsCard({ title, cost, serviceName, icon }: CostAnalyticsProps) {
    return (
        <Paper className="p-2">
            <Group >
                <Image src={`./assets/${icon}.svg`}
                    w={48}
                    mah={48}
                />
                <Stack gap={8}>
                    <Text>{title}</Text>
                    <Group>
                        <Text fz={"md"}>{`$${cost}`} </Text>
                        <Text fz={"sm"} c={"gray"}>{serviceName}</Text>
                    </Group>
                </Stack>
            </Group>
        </Paper>
    )
}