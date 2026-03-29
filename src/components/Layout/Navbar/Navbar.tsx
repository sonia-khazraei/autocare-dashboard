import { Box, Image } from "@mantine/core";
import UserMenu from "../UserMenu";



export default function () {
    return (
        <Box mih={60}  >
            <div className="flex justify-between gap-2 items-center m-2 md:mr-8">
                <Image w={150} h={41}
                    alt='Car Logo'
                    src="./CarLogo.JPG"
                    className="md:!opacity-0"
                />
                <UserMenu />
            </div>
        </Box>
    )
}