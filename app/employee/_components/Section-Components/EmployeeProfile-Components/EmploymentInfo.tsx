// src/app/_components/EmployeeProfile/EmploymentInfo.tsx
import React from "react";

export default function EmploymentInfo({ data }: { data: any }) {
    if (!data) return <div>No employment information available.</div>;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Job Information</h3>
                <p><strong>Employee ID:</strong> {data.employee_id}</p>
                <p><strong>Company:</strong> {data.company_name}</p>
                <p><strong>Branch:</strong> {data.branch}</p>
                <p><strong>Organization:</strong> {data.organization}</p>
                <p><strong>Job Position:</strong> {data.job_position}</p>
                <p><strong>Job Level:</strong> {data.job_level}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Contract Details</h3>
                <p><strong>Employment Status:</strong> {data.employement_status || 'N/A'}</p>
                <p><strong>Join Date:</strong> {data.join_date}</p>
                <p><strong>End Contract Date:</strong> {data.end_contract_date}</p>
            </div>
        </div>
    );
}