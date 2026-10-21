// routes/_auth.tsx
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { getUser } from '../lib/auth'
import AppLayout from '../components/Layout/AppLayout'

export const Route = createFileRoute('/_auth')({
    beforeLoad: ({ location }) => {
        if (!getUser()) {
            throw redirect({
                to: '/login',
                search: { redirect: location.href },
            })
        }
    },
    component: () => (
        <AppLayout>
            <Outlet />
        </AppLayout>
    ),
})