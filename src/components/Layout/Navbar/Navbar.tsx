import { Box } from "@mantine/core";
import UserMenu from "../UserMenu";



export default function () {
    return (
        <Box mih={60}  >
            <div className="flex justify-end gap-2 items-center m-2">
                <UserMenu />
            </div>
        </Box>
    )
}