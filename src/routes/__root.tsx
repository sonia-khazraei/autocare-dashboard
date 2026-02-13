import { createRootRoute, Outlet } from '@tanstack/react-router';
import AppLayout from '../components/Layout/AppLayout';

export const Route = createRootRoute({
    component: () => (
        <AppLayout>
            <Outlet />
        </AppLayout>
    ),
});
