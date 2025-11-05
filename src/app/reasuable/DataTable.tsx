"use client";

import React from "react";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    useReactTable,
    PaginationState,
} from "@tanstack/react-table";
import { Eye, Edit, Trash2 } from "lucide-react";

interface DataTableProps<TData> {
    data: TData[];
    columns: ColumnDef<TData>[];
    onView?: (row: TData) => void;
    onEdit?: (row: TData) => void;
    onDelete?: (row: TData) => void;
    onPassword?: (row: TData) => void;
}

export default function DataTable<TData extends object>({
    data,
    columns: userColumns,
    onView,
    onEdit,
    onDelete,
}: DataTableProps<TData>) {
    const [pagination, setPagination] = React.useState<PaginationState>({
        pageIndex: 0,
        pageSize: 8,
    });

    const actionColumn: ColumnDef<TData> = {
        id: "actions",
        header: "ACTIONS",
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                {onView && (
                    <button
                        onClick={() => onView(row.original)}
                        className="text-blue-600 hover:text-blue-800"
                        title="View"
                    >
                        <Eye className="w-4 h-4" />
                    </button>
                )}
                {onEdit && (
                    <button
                        onClick={() => onEdit(row.original)}
                        className="text-amber-600 hover:text-amber-800"
                        title="Edit"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                )}
                {onDelete && (
                    <button
                        onClick={() => onDelete(row.original)}
                        className="text-red-600 hover:text-red-800"
                        title="Delete"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}

            </div>
        ),
    };

    const columns =
        onView || onEdit || onDelete
            ? [...userColumns, actionColumn]
            : userColumns;

    const table = useReactTable({
        data,
        columns,
        state: {
            pagination,
        },
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        manualPagination: false,
    });

    return (
        <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 border-b">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        className="px-6 py-3 font-medium text-gray-700 uppercase tracking-wider"
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {table.getRowModel().rows.map((row) => (
                            <tr
                                key={row.id}
                                className="hover:bg-gray-50 transition"
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>

                {table.getRowModel().rows.length === 0 && (
                    <div className="text-center py-10 text-gray-500">No data found</div>
                )}
            </div>

            {/* Pagination Controls with icons and page size selector */}
            {/* Pagination Controls with page numbers */}
            <div className="flex items-center justify-between px-4 py-2 border-t bg-gray-50">
                {/* Page navigation buttons with arrows */}
                <div className="flex items-center space-x-2 text-gray-700">
                    <button
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                        title="First Page"
                        className="p-1 rounded disabled:opacity-50 hover:bg-gray-200"
                    >
                        {/* Double left arrow icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            {/* <path strokeLinecap="round" strokeLinejoin="round" d="M18 19l-7-7 7-7M6 19l-7-7 7-7" /> */}
                        </svg>
                    </button>
                    <button
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                        title="Previous Page"
                        className="p-1 rounded disabled:opacity-50 hover:bg-gray-200"
                    >
                        {/* Left arrow icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Page number buttons */}
                    {Array.from({ length: table.getPageCount() }).map((_, i) => {
                        const isCurrent = i === pagination.pageIndex;
                        return (
                            <button
                                key={i}
                                onClick={() => table.setPageIndex(i)}
                                className={`px-3 py-1 rounded ${isCurrent
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-gray-200 text-gray-700"
                                    }`}
                            >
                                {i + 1}
                            </button>
                        );
                    })}

                    <button
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                        title="Next Page"
                        className="p-1 rounded disabled:opacity-50 hover:bg-gray-200"
                    >
                        {/* Right arrow icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <button
                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                        disabled={!table.getCanNextPage()}
                        title="Last Page"
                        className="p-1 rounded disabled:opacity-50 hover:bg-gray-200"
                    >
                        {/* Double right arrow icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            {/* <path strokeLinecap="round" strokeLinejoin="round" d="M6 5l7 7-7 7M18 5l7 7-7 7" /> */}
                        </svg>
                    </button>
                </div>

                {/* Page size selector */}
                <div className="flex items-center space-x-2">
                    <label htmlFor="pageSize" className="text-gray-700 font-semibold">
                        Rows per page:
                    </label>
                    <select
                        id="pageSize"
                        value={pagination.pageSize}
                        onChange={(e) => {
                            setPagination({
                                pageIndex: 0,
                                pageSize: Number(e.target.value),
                            });
                        }}
                        className="border rounded px-2 py-1"
                    >
                        {[8, 10, 20, 30, 50].map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

        </div >
    );
}
