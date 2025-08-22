// src/app/layout.tsx (atau di mana pun file Layout kamu)
import React, {
    ReactNode,
    Fragment,
} from "react";
import { SessionData } from "@/types/type";
import { getSessionUser } from "@/lib/getUserSession";
import Drawer from "./Layout-Components/Drawer";

interface LayoutType {
    children?: ReactNode;
    type?: string;
}

export default async function Layout({
    children,
    type
}: LayoutType) {
    const session: SessionData = await getSessionUser();
    return (
        <Fragment>
            <div className={`flex w-screen h-screen`}>
                {session.isLoggedIn && (
                    <Drawer session={session} />
                )}
                <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
        </Fragment>
    );
}