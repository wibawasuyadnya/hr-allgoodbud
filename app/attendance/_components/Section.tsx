// src/app/_components/Section.tsx
"use client";
import { useDecryptedUserHook } from "@/hook/useDecryptedUser";
import { SessionData } from "@/types/type";
import React, { useState, useEffect } from "react";
import getHeader from "@/lib/getHeader";
import TimeCard from "@/app/dashboard/_components/Section-Components/TimeCard";
import { api } from "@/helper/external-api/apiClient";
import AttendanceLog from "./Section-Components/AttendanceLog";
import Statistics from "./Section-Components/Statistics";

// Type definitions for API responses
interface ApiResponse<T> {
    data: T;
    message: string;
}
interface AttendanceStats {
    early_clockin: string;
    early_clockout: string;
    late_clockin: string;
    late_clockout: string;
    miss_clockin: string;
    miss_clockout: string;
}
interface AttendanceLogEntry {
    id: number;
    action: string;
    timestamp: string;
    notes: string | null;
    photo_url: string;
}
interface AttendanceLogResponse {
    data: AttendanceLogEntry[];
    links: { first: string; last: string; prev: string | null; next: string | null; };
    meta: {
        current_page: number;
        from: number;
        last_page: number;
        links: { url: string | null; label: string; active: boolean; }[];
        path: string;
        per_page: number;
        to: number;
        total: number;
    };
}

export default function Section({ session }: { session: SessionData }) {
    const [stats, setStats] = useState<AttendanceStats | null>(null);
    const [log, setLog] = useState<AttendanceLogEntry[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [paginationMeta, setPaginationMeta] = useState<any>(null);

    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
                const headers = await getHeader({ user: session.user });

                const statsResponse = await api<ApiResponse<AttendanceStats>>({
                    endpoint: "/api/attendance/report-month",
                    method: "GET",
                    options: { headers },
                });

                const logResponse = await api<AttendanceLogResponse>({
                    endpoint: `/api/attendance/list-log?page=${currentPage}`,
                    method: "GET",
                    options: { headers },
                });

                setStats(statsResponse?.data || null);
                setLog(logResponse?.data || null);
                setPaginationMeta(logResponse?.meta || null);
            } catch (error) {
                console.error("Error fetching attendance data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        getData();
    }, [session, currentPage]);

    const handlePageChange = (newPage: number) => {
        if (newPage > 0 && newPage <= paginationMeta?.last_page) {
            setCurrentPage(newPage);
        }
    };

    if (isLoading) {
        return <div className="p-4 flex items-center justify-center h-full">Loading attendance data...</div>;
    }

    return (
        <div className="px-10 py-8 flex-1 flex flex-col h-full">
            <h1 className="text-3xl font-bold mb-6">Attendance</h1>
            <div className="flex flex-row items-stretch gap-6 mb-6">
                <TimeCard />
                <Statistics statsData={stats} />
            </div>
            <div className="flex-1 ">
                <AttendanceLog
                    logData={log}
                    meta={paginationMeta}
                    onPageChange={handlePageChange}
                />
            </div>
        </div>
    );
}