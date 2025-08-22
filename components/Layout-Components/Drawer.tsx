// src/components/Drawer.tsx
"use client";
import React, { use, useState } from "react";
import Link from "next/link";
import { SessionData } from "@/types/type";
import {
    MdOutlineDashboard,
    MdOutlineAccessTime,
    MdOutlinePeople,
    MdOutlineAccessAlarm,
    MdOutlineReportGmailerrorred,
    MdOutlineHourglassBottom,
    MdOutlineCampaign,
    MdOutlineLibraryBooks,
} from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { useDecryptedUserHook } from "@/hook/useDecryptedUser";

export default function Drawer({ session }: { session?: SessionData }) {
    const [isToggled, setIsToggled] = useState(false);

    const toggleDrawer = () => {
        setIsToggled(!isToggled);
    };

    // Dynamically create navItems to include the user ID in the employee URL
    const navItems = [
        { name: "Dashboard", icon: <MdOutlineDashboard />, href: "/dashboard" },
        { name: "Attendance", icon: <MdOutlineAccessTime />, href: "/attendance" },
        { name: "Employee Info", icon: <MdOutlinePeople />, href: `/employee` }, // Fixed URL
        { name: "Time Off", icon: <MdOutlineAccessAlarm />, href: "/timeoff" },
        { name: "Over Time", icon: <MdOutlineHourglassBottom />, href: "/overtime" },
        { name: "Announcement", icon: <MdOutlineCampaign />, href: "/announcement" },
        { name: "Journal", icon: <MdOutlineLibraryBooks />, href: "/journal" },
        { name: "Reports", icon: <MdOutlineReportGmailerrorred />, href: "/reports" },
    ];

    return (
        <div
            className={`h-screen bg-[#EE2427] text-white transition-all duration-300 ${isToggled ? "w-20" : "w-64"
                }`}
        >
            {/* Header with toggle button and HRMS AGB */}
            <div className={`flex items-center ${isToggled && "justify-center"} px-4 py-4 border-b border-white`}>
                <button onClick={toggleDrawer} className="text-2xl">
                    <RxHamburgerMenu />
                </button>
                {
                    !isToggled && (
                        <h1
                            className={`ml-4 text-xl font-bold transition-opacity duration-300 ${isToggled ? "opacity-0 w-0 overflow-hidden" : "opacity-100"
                                }`}
                        >
                            HRMS AGB
                        </h1>
                    )
                }
            </div>
            {/* Side Navigation */}
            <nav className="mt-4">
                <ul>
                    {navItems.map((item, index) => (
                        <li key={index} className="mb-2">
                            <Link
                                href={item.href}
                                className={`flex items-center ${isToggled && "justify-center"} ${isToggled ? "px-2" : "px-4"} gap-3 py-3 rounded-md hover:bg-red-400 mx-2`}
                            >
                                <div className="text-2xl">{item.icon}</div>
                                {!isToggled && (
                                    <span
                                        className={`transition-opacity duration-300 ${isToggled ? "opacity-0 w-0 overflow-hidden" : "opacity-100"
                                            }`}
                                    >
                                        {item.name}
                                    </span>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}