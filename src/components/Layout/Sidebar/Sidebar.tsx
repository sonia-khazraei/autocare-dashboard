
import { Group, Image } from '@mantine/core';
import classes from './Sidebar.module.css';
import { Link } from '@tanstack/react-router';
import { data } from "./SidebarLinks"

export default function Sidebar() {

    const links = data.map((item) => (
        <Link to={item.link}
            activeProps={{ className: classes.active }}
            className={classes.link} key={item.label} >
            <item.icon className={classes.linkIcon} stroke={2} />
            <span className={classes.linkLabel}>{item.label}</span>
        </Link>
    ));

    return (
        <nav className={`!hidden md:!flex ${classes.navbar} w-1/5`}>
            <div className={classes.navbarMain}>
                <Group className={classes.header} justify="space-between">
                    <Image w={150} mah={50}
                        alt='Car Logo'
                        src="./CarLogo.JPG"
                    />
                </Group>
                {links}
            </div>
        </nav>
    );
}