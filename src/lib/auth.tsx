
export const getUser = () => {
    try {
        const raw = localStorage.getItem('user')
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export const login = (user: { name: string }) =>
    localStorage.setItem('user', JSON.stringify(user))

export const logout = () => localStorage.removeItem('user')