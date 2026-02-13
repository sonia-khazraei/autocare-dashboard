import {
    IconChartBar,
    IconLogout,
    IconCalendarMonth,
    IconCalendar,
    IconSwitchHorizontal,
    IconHome,
    IconCar
} from '@tabler/icons-react';
import { Code, Group } from '@mantine/core';
import classes from './Sidebar.module.css';
import { Link } from '@tanstack/react-router';

const data = [
    { link: '/', label: 'Dashboard', icon: IconHome },
    { link: '/cars', label: 'My Cars', icon: IconCar },
    { link: '/book', label: 'Book a Service', icon: IconCalendar },
    { link: '/reservations', label: 'Reservations', icon: IconCalendarMonth },
    { link: '/analytics', label: 'Analytics', icon: IconChartBar },
];

export default function Sidebar() {

    const links = data.map((item) => (
        <Link to={item.link}
            activeProps={{ className: classes.active }}
            className={classes.link} key={item.label} >
            <item.icon className={classes.linkIcon} stroke={1.5} />
            <span>{item.label}</span>
        </Link>
    ));

    return (
        <nav className={classes.navbar}>
            <div className={classes.navbarMain}>
                <Group className={classes.header} justify="space-between">
                    <IconCar size={28} />
                    <Code fw={700}>v3.1.2</Code>
                </Group>
                {links}
            </div>

            <div className={classes.footer}>
                <a href="#" className={classes.link} onClick={(event) => event.preventDefault()}>
                    <IconSwitchHorizontal className={classes.linkIcon} stroke={1.5} />
                    <span>Change account</span>
                </a>

                <a href="#" className={classes.link} onClick={(event) => event.preventDefault()}>
                    <IconLogout className={classes.linkIcon} stroke={1.5} />
                    <span>Logout</span>
                </a>
            </div>
        </nav>
    );
}