// src/app/_components/Attendance/AttendanceLog.tsx
"use client";

import React from "react";

const AttendanceLog = ({ logData, meta, onPageChange }: { logData: any; meta: any; onPageChange: (page: number) => void; }) => {
    // Check if logData is a valid array before rendering
    if (!Array.isArray(logData) || logData.length === 0) {
        return (
            <div className="p-4 w-full h-full flex items-center justify-center">
                <p className="text-gray-500">No attendance log found.</p>
            </div>
        );
    }

    return (
        <div className="w-full mt-6 flex flex-col h-full">
            <h3 className="text-xl font-semibold mb-4">Attendance Log</h3>
            <div className="flex-1 overflow-y-auto pr-2">
                <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
                    <thead>
                        <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">Description</th>
                            <th className="py-3 px-6 text-left">Timestamp</th>
                            <th className="py-3 px-6 text-left">Notes</th>
                            <th className="py-3 px-6 text-left">Photo</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {logData.map((entry: any) => (
                            <tr key={entry.id} className="border-b border-gray-200 hover:bg-gray-100">
                                <td className="py-3 px-6 text-left whitespace-nowrap">{entry.action}</td>
                                <td className="py-3 px-6 text-left">{entry.timestamp}</td>
                                <td className="py-3 px-6 text-left">{entry.notes || 'N/A'}</td>
                                <td className="py-3 px-6 text-left">
                                    {entry.photo_url ? (
                                        <a href={entry.photo_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                            View Photo
                                        </a>
                                    ) : 'N/A'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            {meta && meta.last_page > 1 && (
                <div className="flex justify-between items-center mt-4">
                    <button
                        onClick={() => onPageChange(meta.current_page - 1)}
                        disabled={meta.current_page === 1}
                        className="py-2 px-4 rounded-md bg-gray-200 text-gray-700 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span>
                        Page {meta.current_page} of {meta.last_page}
                    </span>
                    <button
                        onClick={() => onPageChange(meta.current_page + 1)}
                        disabled={meta.current_page === meta.last_page}
                        className="py-2 px-4 rounded-md bg-gray-200 text-gray-700 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default AttendanceLog;