import { Box } from "@mantine/core";
import type { WithChildren } from "../../../types/global"



export default function ({ children }: WithChildren) {
    return (
        <Box h={60}  >{children}</Box>
    )
}