import { Box } from "@mantine/core";
import { Link } from '@tanstack/react-router';
import { data } from "./SidebarLinks";
import classes from './Sidebar.module.css';

export default function BottomNavigationBar() {
    return (
        <Box style={{ paddingBottom: "env(safe-area-inset-bottom)" }} className="flex justify-center md:hidden" >
            {data.map(item => (
                <Link to={item.link}
                    activeProps={{ className: classes.active }}
                    className={`${classes.link} ${classes.bottomLink}`}
                    key={item.label} >
                    <item.icon className={`${classes.linkIcon} ${classes.bottomLinkIcon}`} stroke={2} />
                    <span className={`text-xs ${classes.linkLabel}`}>{item.label}</span>
                </Link>
            ))}
        </Box>
    )
}