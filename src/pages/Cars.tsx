import { Button, Stack, Modal, Text, Select, Space, PinInput, Group, Box } from "@mantine/core";
import { IconPlus } from '@tabler/icons-react'
import { useDisclosure } from '@mantine/hooks';
import { DeleteCarById, GetCarModles, GetMyCars, SaveCars } from "../lib/Util";
import { useForm } from "@mantine/form";
import type { Car as CarType } from "../types/global";
import Car from "../components/cards/Car";
import { useState } from "react";


export default function Cars() {
    const myCars = GetMyCars()

    const [cars, setMyCars] = useState(myCars)

    const form = useForm({
        initialValues: {
            carModel: null as string | null,
            year: null as string | null,
            platePrefix: "",
            plateNumber: "",
            plateSuffix: "",
        },
        validate: {
            carModel: (value) => (!value ? "Required" : null),
            year: (value) => (!value ? "Required" : null),
            platePrefix: (value) =>
                value.length !== 2 ? "Invalid plate" : null,
            plateNumber: (value) =>
                value.length !== 3 ? "Invalid plate" : null,
            plateSuffix: (value) =>
                value.length !== 2 ? "Invalid plate" : null,
        },
    });

    const [opened, { open, close }] = useDisclosure(false);

    const handleAddCar = () => {
        const [brand, model] = form.values.carModel ? form.values.carModel.split("-") : ""

        const newCar: CarType = {
            id: crypto.randomUUID(),
            brand: brand.charAt(0).toUpperCase() + brand.slice(1),
            model: model.charAt(0).toUpperCase() + model.slice(1),
            year: Number(form.values.year),
            plateNumber: `${form.values.platePrefix.toUpperCase()}-${form.values.plateNumber}-${form.values.plateSuffix.toUpperCase()}`,
            engineType: "petrol",
            mileage: 0,
            color: "Unknown",
            createdAt: new Date().toISOString().split("T")[0],
            totalServices: 0,
        };

        const cars = GetMyCars();

        SaveCars([...cars, newCar]);
        setMyCars([...cars, newCar])
        form.reset()
        close()
    };



    const carModels = GetCarModles()
    return (
        <div >
            <Modal opened={opened} onClose={close} size="md" title="Add New Car" centered  >
                <Stack>
                    <Select required
                        label="Car Brand"
                        data={carModels}
                        searchable
                        {...form.getInputProps("carModel")}
                    />
                    <Select required
                        label="Year"
                        data={['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018']}
                        searchable
                        {...form.getInputProps("year")}
                    />
                    <Box>
                        <Text > Plate Number <span style={{ color: "red" }}>*</span></Text>
                        <Group wrap="nowrap">
                            <PinInput
                                length={2}
                                placeholder="A"
                                value={form.values.platePrefix}
                                type={/^[a-z]*$/}
                                onChange={(value) =>
                                    form.setFieldValue("platePrefix", value.toUpperCase())
                                }
                            />
                            -
                            <PinInput
                                length={3}
                                value={form.values.plateNumber}
                                placeholder="1"
                                inputMode="numeric"
                                onChange={(value) =>
                                    form.setFieldValue("plateNumber", value)
                                }
                            />
                            -
                            <PinInput
                                length={2}
                                placeholder="B"
                                value={form.values.plateSuffix}
                                onChange={(value) =>
                                    form.setFieldValue("plateSuffix", value.toUpperCase())
                                }
                            />
                        </Group>
                    </Box>
                    <Space h={12} />
                    <Button disabled={!form.isValid()} w={200} className="m-auto" onClick={handleAddCar}>
                        Add
                    </Button>

                </Stack>
            </Modal>

            <Stack align="center"  >
                {cars.map(c => <Car modelName={`${c.brand} ${c.model}`} modelYear={c.year}
                    plateNumber={c.plateNumber} totalService={c.totalServices} id={c.id} onDelete={() => {
                        const updatedCars = DeleteCarById(c.id)
                        setMyCars(updatedCars)
                    }} />)}
            </Stack>
            <Space h={32} />
            <div className="w-full bg-neutral-100 py-2 fixed bottom-[100px] md:bottom-[10px]">
                <Button leftSection={<IconPlus size={16} />} className="" onClick={open} >Add New Car</Button>
            </div>
        </div>
    )
}