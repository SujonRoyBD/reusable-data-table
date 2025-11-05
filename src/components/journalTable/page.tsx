"use client";

import React, { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import DataTable from "@/app/reasuable/DataTable";

interface Person {
    id: number;
    name: string;
    email: string;
    password: string;
    time: string;
    year: string;
}

export default function Dashboard() {
    const [data, setData] = useState<Person[]>([
        { id: 1, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 2, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 3, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        { id: 4, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 5, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 6, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        // ... অন্যান্য ডাটা
        { id: 7, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 8, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 9, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        // ... অন্যান্য ডাটা
        { id: 10, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 11, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 12, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        // // ... অন্যান্য ডাটা
        { id: 13, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 14, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 15, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        { id: 1, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 2, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 3, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        { id: 4, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 5, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 6, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        // ... অন্যান্য ডাটা
        { id: 7, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 8, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 9, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        // ... অন্যান্য ডাটা
        { id: 10, name: "Sujon Roy", email: "sujon@example.com", password: "secret123", time: "10:30 AM", year: "2003" },
        { id: 11, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2004" },
        { id: 12, name: "Sujon Royee", email: "sujon@example.com", password: "pass456", time: "11:45 AM", year: "2008" },
        // // ... অন্যান্য ডাটা
    ]);

    const columns: ColumnDef<Person>[] = [
        { accessorKey: "name", header: "Name" },
        { accessorKey: "email", header: "Email" },
        { accessorKey: "password", header: "Password" },
        { accessorKey: "time", header: "Time" },
        {
            accessorKey: "year",
            header: "Year",
            cell: ({ getValue }) => {
                const year = getValue<string>();
                const is2008 = year === "2008";
                return (
                    <span
                        className={`px-2 py-1 rounded font-semibold ${is2008
                            ? "bg-red-200 text-red-800"  // ২০০৮ হলে রঙ আলাদা
                            : "bg-gray-100 text-gray-800"  // অন্যগুলো জন্য ডিফল্ট রঙ
                            }`}
                    >
                        {year}
                    </span>
                );
            },
        },
    ];

    const handleView = (row: Person) => alert(`View ${row.name}`);
    const handleEdit = (row: Person) => alert(`Edit ${row.name}`);
    const handleDelete = (row: Person) => {
        if (confirm(`Are you sure to delete ${row.name}?`)) {
            setData(data.filter((d) => d.id !== row.id));
        }
    };

    return (
        <div className="p-6">
            <h1 className="mb-6 text-2xl font-bold">User List</h1>
            <DataTable
                data={data}
                columns={columns}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}
