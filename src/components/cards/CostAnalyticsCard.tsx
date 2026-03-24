import { Group, Paper, Stack, Text } from "@mantine/core";
import { IconAnalyze } from '@tabler/icons-react'

type CostAnalyticsProps = {
    title: string;
    cost: number;
    serviceName?: string
}

export default function CostAnalyticsCard({ title, cost, serviceName }: CostAnalyticsProps) {
    return (
        <Paper>
            <Group>
                <IconAnalyze size={48} />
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