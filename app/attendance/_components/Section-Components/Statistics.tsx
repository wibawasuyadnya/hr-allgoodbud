// app/_components/Attendance/Statistics.tsx
"use client";
import React from "react";

const Statistics = ({ statsData }: { statsData: any }) => {
    if (!statsData) {
        return <div className="p-4 w-full h-full flex items-center justify-center">No stats available.</div>;
    }

    return (
        <div className="bg-gray-100 p-6 rounded-lg shadow-md w-full">
            <h3 className="text-xl font-semibold mb-4">Monthly Report</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Object.entries(statsData).map(([key, value]) => (
                    <div key={key} className="p-4 bg-white rounded-md shadow-sm text-center">
                        <p className="text-2xl font-bold text-gray-800">{String(value)}</p>
                        <p className="text-sm text-gray-500 capitalize">{key.replace(/_/g, ' ')}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Statistics;