import { SegmentedControl, SimpleGrid, Space, Box } from "@mantine/core";
import Service from "../components/cards/Service";
import servicesData from '../mocks/data/services.json';
import { useState } from "react";

export default function BookService() {
    const list = new Set(servicesData.services.map(s => s.category))
    const categories = ["All", ...list]
    const [viewMode, setViewMode] = useState("All");
    const services = viewMode != "All" ? servicesData.services.filter(s => s.category == viewMode) : servicesData.services
    return (
        <div>
            <Box className="!fixed z-1 w-full bg-[#f5f5f5]">
                <SegmentedControl className="" value={viewMode} onChange={setViewMode} data={categories} />
            </Box>
            <Space h={36} />
            <SimpleGrid cols={{ base: 1, md: 2, lg: 3 }}>
                {services.map(s => <Service {...s} />)}
            </SimpleGrid>
        </div >

    )
}