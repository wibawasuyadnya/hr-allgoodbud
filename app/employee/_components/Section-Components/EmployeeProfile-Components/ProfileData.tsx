// src/app/_components/EmployeeProfile/PersonalData.tsx
import React from "react";
export default function PersonalData({ data }: { data: any }) {
    if (!data) return <div>No personal data available.</div>;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Basic Information</h3>
                <p><strong>Full Name:</strong> {data.full_name}</p>
                <p><strong>Email:</strong> {data.email}</p>
                <p><strong>Phone:</strong> {data.phone || 'N/A'}</p>
                <p><strong>Birthdate:</strong> {data.birthdate}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Personal Details</h3>
                <p><strong>Gender:</strong> {data.gender}</p>
                <p><strong>Marital Status:</strong> {data.marital_status}</p>
                <p><strong>Blood Type:</strong> {data.blood_type || 'N/A'}</p>
                <p><strong>Religion:</strong> {data.religion}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg col-span-1 md:col-span-2">
                <h3 className="font-semibold text-lg mb-2">Address and IDs</h3>
                <p><strong>NIK:</strong> {data.nik}</p>
                <p><strong>Passport Number:</strong> {data.passport_number || 'N/A'}</p>
                <p><strong>Citizen ID Address:</strong> {data.citizen_id_address}</p>
                <p><strong>Residential Address:</strong> {data.residential_address}</p>
            </div>
        </div>
    );
}