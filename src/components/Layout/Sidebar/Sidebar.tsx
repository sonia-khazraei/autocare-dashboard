import { useState } from 'react';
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

const data = [
    { link: '', label: 'Dashboard', icon: IconHome },
    { link: '', label: 'My Cars', icon: IconCar },
    { link: '', label: 'Book a Service', icon: IconCalendar },
    { link: '', label: 'Reservations', icon: IconCalendarMonth },
    { link: '', label: 'Analytics', icon: IconChartBar },
];

export default function Sidebar() {
    const [active, setActive] = useState('Billing');

    const links = data.map((item) => (
        <a
            className={classes.link}
            data-active={item.label === active || undefined}
            href={item.link}
            key={item.label}
            onClick={(event) => {
                event.preventDefault();
                setActive(item.label);
            }}
        >
            <item.icon className={classes.linkIcon} stroke={1.5} />
            <span>{item.label}</span>
        </a>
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