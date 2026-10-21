import { Button, Menu } from "@mantine/core";
import { AvatarIcon, ChangePassword, IconChevronDown, Logout } from "../../icons/Icons";
import { logout } from "../../lib/auth";
import { useRouter } from "@tanstack/react-router";

export default function UserMenu() {
    const router = useRouter()
    const handleLogout = async () => {
        logout()
        await router.invalidate()          // re-run beforeLoad checks
        router.navigate({ to: '/login' })
    }
    return (
        <Menu shadow="lg" withArrow>
            <Menu.Target>
                <Button
                    leftSection={<AvatarIcon />}
                    rightSection={<IconChevronDown />}
                    color="blcak"
                    variant="subtle"
                    className="!rounded-full mt-1 hover:!bg-gray-100"
                >
                    Admin
                </Button>
            </Menu.Target>

            <Menu.Dropdown>
                <Menu.Item leftSection={<ChangePassword />} >
                    Change Password
                </Menu.Item>
                <Menu.Item leftSection={<Logout />} onClick={handleLogout}>
                    Logout
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    )
}