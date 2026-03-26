import { Button, Menu } from "@mantine/core";
import { AvatarIcon, ChangePassword, IconChevronDown, Logout, User } from "../../icons/Icons";

export default function UserMenu() {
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
                <Menu.Item leftSection={<Logout />} >
                    Logout
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    )
}