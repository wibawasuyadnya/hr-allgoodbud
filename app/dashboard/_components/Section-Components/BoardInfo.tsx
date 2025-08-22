// src/app/_components/Section.tsx (or wherever your Section-Components/BoardInfo.tsx is located)
"use client";
import { SessionData } from "@/types/type";
import React, { useState, useEffect } from "react";
import { useDecryptedUserHook } from "@/hook/useDecryptedUser";

// Dummy data for announcements
const dummyAnnouncements = [
    {
        title: "DAY OFF for Indonesian Independence Day",
        desc: "National holiday to commemorate the 80th anniversary of the Republic of Indonesia's Independence Day.",
        type: "holiday",
        date: new Date("2025-08-17"),
    },
    {
        title: "Someone is on Leave",
        desc: "From August 20, 2025 to August 25, 2025, Budi Susanto is on annual leave. Please take note.",
        type: "announcement",
        date: new Date("2025-08-20"),
    },
    {
        title: "Weekly Meeting",
        desc: "weekly meeting for all teams will be held on August 22, 2025 at 03:00 AM WITA in the main meeting room.",
        type: "announcement",
        date: new Date("2025-08-28"),
    },
];

const AnnouncementBoard = ({ session }: { session: SessionData }) => {
    const [currentMonthAnnouncements, setCurrentMonthAnnouncements] = useState<any[]>([]);

    useEffect(() => {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        const filteredAnnouncements = dummyAnnouncements.filter((announcement) => {
            const announcementDate = new Date(announcement.date);
            return announcementDate.getMonth() === currentMonth && announcementDate.getFullYear() === currentYear;
        });

        setCurrentMonthAnnouncements(filteredAnnouncements);
    }, []);

    return (
        <div className="p-4 bg-gray-100 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Announcements Board</h2>
            {currentMonthAnnouncements.length > 0 ? (
                currentMonthAnnouncements.map((announcement, index) => (
                    <div key={index} className="mb-4 p-4 border-l-4 border-red-500 bg-white rounded-md">
                        <h3 className="text-lg font-bold">{announcement.title}</h3>
                        <p className="text-sm text-gray-600">{announcement.desc}</p>
                    </div>
                ))
            ) : (
                <p className="text-gray-500">No announcements for this month.</p>
            )}
        </div>
    );
};

export { AnnouncementBoard };