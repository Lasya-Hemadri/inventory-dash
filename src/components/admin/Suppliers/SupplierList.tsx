"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  ColumnDef,
} from "@tanstack/react-table";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, Pen } from "lucide-react";
import { useRouter } from "next/navigation";

// ---------------------------------------------------------
// TYPE
// ---------------------------------------------------------
type Supplier = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  status: "Active" | "Inactive";
};

// ---------------------------------------------------------
// SAMPLE DATA
// ---------------------------------------------------------
const SUPPLIER_DATA: Supplier[] = [
  {
    id: "1",
    name: "John Carter",
    company: "TechMart",
    email: "john@techmart.com",
    phone: "9876543210",
    address: "Hyderabad, Telangana",
    status: "Active",
  },
  {
    id: "2",
    name: "Priya Sharma",
    company: "Office Supplies Co.",
    email: "priya@officeco.com",
    phone: "9988776655",
    address: "Mumbai, Maharashtra",
    status: "Active",
  },
  {
    id: "3",
    name: "David Lee",
    company: "FurniWorld",
    email: "david@furniworld.com",
    phone: "8877665544",
    address: "Bangalore, Karnataka",
    status: "Inactive",
  },
];

// ---------------------------------------------------------
export default function SupplierList() {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState("");

  const columns: ColumnDef<Supplier>[] = [
    {
      accessorKey: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
        />
      ),
    },

    { accessorKey: "name", header: "Supplier Name" },
    { accessorKey: "company", header: "Company" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "address", header: "Address" },

    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            row.original.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {row.original.status}
        </span>
      ),
    },

    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <button
            className="bg-blue-500 text-white p-1 rounded"
            onClick={() => router.push(`/suppliers/view/${row.original.id}`)}
          >
            <Eye size={14} />
          </button>

          <button
            className="bg-green-500 text-white p-1 rounded"
            onClick={() => router.push(`/suppliers/edit/${row.original.id}`)}
          >
            <Pen size={14} />
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: SUPPLIER_DATA,
    columns,
    state: { sorting, globalFilter: filtering },
    onSortingChange: setSorting,
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <Card className="p-6 shadow-md">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Supplier List</h2>
          <p className="text-sm text-gray-500">Manage your supplier records.</p>
        </div>

        <button
          onClick={() => router.push("/suppliers/add")}
          className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700"
        >
          + Add Supplier
        </button>
      </div>

      {/* FILTER */}
      <div className="flex justify-between items-center mb-4 text-sm">
        <div className="flex items-center gap-2">
          Show
          <select
            className="border rounded px-2 py-1"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20].map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
          entries
        </div>

        <div className="flex items-center gap-2">
          Search:
          <input
            className="border rounded px-2 py-1"
            value={filtering}
            onChange={(e) => setFiltering(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-auto border rounded-md">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-xs uppercase">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 cursor-pointer"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {header.column.getIsSorted() === "asc" && " 🔼"}
                    {header.column.getIsSorted() === "desc" && " 🔽"}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row, idx) => (
              <tr key={row.id} className={idx % 2 ? "bg-gray-50" : "bg-white"}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 border-t">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center mt-4 text-sm">
        <button
          className="border px-3 py-1 rounded disabled:opacity-50"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </button>

        <span>
          Page <strong>{table.getState().pagination.pageIndex + 1}</strong>
        </span>

        <button
          className="border px-3 py-1 rounded disabled:opacity-50"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </button>
      </div>
    </Card>
  );
}
