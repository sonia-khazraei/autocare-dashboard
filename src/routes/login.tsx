// routes/login.tsx
import { createFileRoute, redirect } from '@tanstack/react-router'
import { getUser } from '../lib/auth'
import Login from '../pages/Login'

export const Route = createFileRoute('/login')({
    validateSearch: (search: Record<string, unknown>) => ({
        redirect: (search.redirect as string) || '/',
    }),
    beforeLoad: ({ search }) => {
        if (getUser()) throw redirect({ to: search.redirect })
    },
    component: LoginRoute,
})

function LoginRoute() {
    const { redirect } = Route.useSearch()
    return <Login redirectTo={redirect} />
}