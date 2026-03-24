import type { ReactNode } from "react";

export type WithChildren = {
    children: ReactNode;
};

export type ReservationProps = {
    carModel: string;
    plateNumber: string;
    serviceType: string;
    serviceDate: string;
    cost: number;
    state: string;
}