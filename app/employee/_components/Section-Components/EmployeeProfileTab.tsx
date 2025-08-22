// src/app/_components/EmployeeProfile/Tabs.tsx
"use client";

import React, { useState } from "react";
import PersonalData from "./EmployeeProfile-Components/ProfileData";
import EmploymentInfo from "./EmployeeProfile-Components/EmploymentInfo";
import PayrollInfo from "./EmployeeProfile-Components/PayrollInfo";

export default function Tabs({ profileData }: { profileData: any }) {
    const [activeTab, setActiveTab] = useState("personal");

    const renderContent = () => {
        switch (activeTab) {
            case "personal":
                return <PersonalData data={profileData} />;
            case "employment":
                return <EmploymentInfo data={profileData} />;
            case "payroll":
                return <PayrollInfo data={profileData} />;
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex space-x-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab("personal")}
                    className={`py-2 px-4 transition-colors duration-200 ${activeTab === "personal" ? "border-b-2 border-red-600 text-red-600 font-semibold" : "text-gray-500 hover:text-gray-800"
                        }`}
                >
                    Personal Data
                </button>
                <button
                    onClick={() => setActiveTab("employment")}
                    className={`py-2 px-4 transition-colors duration-200 ${activeTab === "employment" ? "border-b-2 border-red-600 text-red-600 font-semibold" : "text-gray-500 hover:text-gray-800"
                        }`}
                >
                    Employment Info
                </button>
                <button
                    onClick={() => setActiveTab("payroll")}
                    className={`py-2 px-4 transition-colors duration-200 ${activeTab === "payroll" ? "border-b-2 border-red-600 text-red-600 font-semibold" : "text-gray-500 hover:text-gray-800"
                        }`}
                >
                    Payroll Info
                </button>
            </div>
            <div className="mt-4 flex-1 overflow-y-auto">
                {renderContent()}
            </div>
        </div>
    );
}