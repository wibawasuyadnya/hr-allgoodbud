// src/app/_components/EmployeeProfile/PayrollInfo.tsx
import React from "react";

export default function PayrollInfo({ data }: { data: any }) {
    if (!data) return <div>No payroll information available.</div>;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Payment Details</h3>
                <p><strong>Payment Account:</strong> {data.payment_account}</p>
                <p><strong>NPWP:</strong> {data.npwp}</p>
                <p><strong>PTKP:</strong> {data.ptkp}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">BPJS</h3>
                <p><strong>BPJS Ketenagakerjaan:</strong> {data.bpjs_ketenagakerjaan}</p>
                <p><strong>BPJS Kesehatan:</strong> {data.bpjs_kesehatan}</p>
            </div>
        </div>
    );
}