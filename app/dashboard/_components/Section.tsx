// app/_components/Section.tsx
"use client";
import { useDecryptedUserHook } from "@/hook/useDecryptedUser";
import { SessionData } from "@/types/type";
import React, { useState, useEffect } from "react";
import { AnnouncementBoard } from "./Section-Components/BoardInfo";
import TimeCard from "./Section-Components/TimeCard";

export default function Section({ session }: { session: SessionData }) {
    const user = useDecryptedUserHook(session.user);
    const [greeting, setGreeting] = useState("");

    useEffect(() => {
        const currentHour = new Date().getHours();
        if (currentHour >= 5 && currentHour < 12) {
            setGreeting("Good Morning");
        } else if (currentHour >= 12 && currentHour < 18) {
            setGreeting("Good Afternoon");
        } else {
            setGreeting("Good Night");
        }
    }, []);

    return (
        <div className="px-10 py-8">
            <div className="flex flex-row items-center gap-4 mb-4 justify-between">
                <h1 className="text-4xl font-bold">
                    {greeting}, {user?.full_name}
                </h1>
                {user?.profile_picture ? (
                    <img
                        src={user.profile_picture}
                        alt="Profile Picture"
                        className="w-12 h-w-12 rounded-full object-cover border-2 border-white shadow-md"
                    />
                ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-400 flex items-center justify-center text-white text-xl font-bold">
                        {user?.full_name}
                    </div>
                )}
            </div>
            <p className="text-black mb-6">Welcome to your dashboard.</p>
            <div className="flex flex-row items-stretch h-full gap-4 mt-6">
                <TimeCard />
                <AnnouncementBoard session={session} />
            </div>
        </div>
    );
}