import { Fragment } from "react"
import classes from "./Layout.module.css"
import Sidebar from "./Sidebar/Sidebar"
import type { WithChildren } from "../../types/global"
import Navbar from "./Navbar/Navbar"



export default function AppLayout({ children }: WithChildren) {
    return (
        <Fragment>
            <div className="h-full w-full flex flex-row">
                <Sidebar />
                <div className={`flex flex-col h-full grow ${classes.parentContent}`}>
                    <Navbar>Navbar</Navbar>
                    <ScrollArea className={`grow mt-1 bg-neutral-100 ${classes.content}`} classNames={{ content: "h-full" }}>
                        {children}
                    </ScrollArea>
                </div>
            </div>
        </Fragment>)

}