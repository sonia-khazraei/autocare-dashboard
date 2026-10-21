import { createFileRoute } from '@tanstack/react-router';
import Cars from '../../pages/Cars';

export const Route = createFileRoute('/_auth/cars')({
    component: Cars,
});
