// src/app/_components/Section-Components/TimeCard.tsx
"use client";

import React, { useState, useEffect } from "react";
import { format, differenceInSeconds } from "date-fns";

const TimeCard = () => {
    const [clockInTime, setClockInTime] = useState<Date | null>(null);
    const [clockOutTime, setClockOutTime] = useState<Date | null>(null);
    const [workDuration, setWorkDuration] = useState<number>(0);

    // Function to calculate work duration
    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (clockInTime && !clockOutTime) {
            // Update duration every second if clocked in but not out
            interval = setInterval(() => {
                setWorkDuration(differenceInSeconds(new Date(), clockInTime));
            }, 1000);
        } else if (clockInTime && clockOutTime) {
            // Calculate final duration when clocked out
            setWorkDuration(differenceInSeconds(clockOutTime, clockInTime));
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [clockInTime, clockOutTime]);

    const handleClockIn = () => {
        if (!clockInTime) {
            setClockInTime(new Date());
            setClockOutTime(null);
            setWorkDuration(0);
        }
    };

    const handleClockOut = () => {
        if (clockInTime && !clockOutTime) {
            setClockOutTime(new Date());
        }
    };

    const formatDuration = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours}h ${minutes}m ${secs}s`;
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-sm w-full h-full font-sans flex flex-col">
            <div className="flex flex-col mb-4">
                <p className="text-xl font-semibold text-gray-800">
                    {format(new Date(), "d MMMM yyyy")}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    {format(new Date(), "EEEE")} |{" "}
                    {clockInTime ? format(clockInTime, "HH:mm") : "--:--"} -{" "}
                    {clockOutTime ? format(clockOutTime, "HH:mm") : "--:--"}
                </p>
            </div>
            <div className="border-t border-gray-200 pt-4 mb-4 flex-1">
                <p className="text-sm text-gray-500">Work Duration:</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">
                    {formatDuration(workDuration)}
                </p>
            </div>
            <div className="flex justify-between space-x-4 mt-auto">
                <button
                    onClick={handleClockIn}
                    disabled={!!clockInTime}
                    className={`flex-1 py-2 px-4 rounded-md text-white font-semibold transition-colors duration-200 ${clockInTime ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
                >
                    Clock In
                </button>
                <button
                    onClick={handleClockOut}
                    disabled={!clockInTime || !!clockOutTime}
                    className={`flex-1 py-2 px-4 rounded-md text-white font-semibold transition-colors duration-200 ${!clockInTime || !!clockOutTime ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"}`}
                >
                    Clock Out
                </button>
            </div>
        </div>
    );
};

export default TimeCard;