"use client";
import { SessionData } from "@/types/type";
import React, { useState, useEffect } from "react";
import Tabs from "./Section-Components/EmployeeProfileTab";
import getHeader from "@/lib/getHeader"; // Replace with the actual path to your getHeader utility
import { api } from "@/helper/external-api/apiClient";

export default function Section({ session }: { session: SessionData }) {
    const [profileData, setProfileData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
                // Get the headers for the API call using the session.
                const headers = await getHeader({ user: session.user });

                const response = await api({
                    endpoint: "/api/profile",
                    method: "GET",
                    options: { headers },
                });

                // Set the profile data from the response.
                if (response) {
                    setProfileData(response);
                }
            } catch (error) {
                console.error("Error fetching profile data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        getData();
    }, [session]);

    if (isLoading) {
        return <div className="p-4 flex items-center justify-center h-full">Loading profile...</div>;
    }

    if (!profileData) {
        return <div className="p-4 flex items-center justify-center h-full">Profile data not found.</div>;
    }

    return (
        <div className="px-10 py-8 flex-1 flex flex-col h-full">
            <h1 className="text-3xl font-bold mb-6">Employee Info</h1>
            <Tabs profileData={profileData} />
        </div>
    );
}