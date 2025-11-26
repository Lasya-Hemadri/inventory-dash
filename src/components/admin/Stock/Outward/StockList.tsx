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
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

type OutwardItem = {
  id: string;
  image: string;
  product: string;
  issuedTo: string;
  qty: number;
  purpose: string;
  date: string;
};

const OUTWARD_DATA: OutwardItem[] = [
  {
    id: "1",
    image: "https://github.com/shadcn.png",
    product: "Wireless Mouse",
    issuedTo: "Sales Department",
    qty: 5,
    purpose: "Sales Order #102",
    date: "2025-02-16",
  },
  {
    id: "2",
    image: "https://github.com/shadcn.png",
    product: "Keyboard",
    issuedTo: "John Doe",
    qty: 3,
    purpose: "Customer Order #155",
    date: "2025-02-18",
  },
];

export default function StockOutwardList() {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState("");

  const columns: ColumnDef<OutwardItem>[] = [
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

    {
      accessorKey: "image",
      header: "Image",
      cell: ({ row }) => (
        <img
          src={row.original.image}
          className="h-12 w-12 rounded border object-cover"
        />
      ),
    },

    { accessorKey: "product", header: "Product" },
    { accessorKey: "issuedTo", header: "Issued To" },

    {
      accessorKey: "qty",
      header: "Qty",
      cell: ({ row }) => (
        <span className="px-2 py-1 rounded text-xs bg-red-100 text-red-700">
          -{row.original.qty}
        </span>
      ),
    },

    { accessorKey: "purpose", header: "Purpose" },
    { accessorKey: "date", header: "Date" },

    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          onClick={() => router.push(`/stock/outward/view/${row.original.id}`)}
          className="bg-blue-500 p-1 rounded text-white"
        >
          <Eye size={14} />
        </button>
      ),
    },
  ];

  const table = useReactTable({
    data: OUTWARD_DATA,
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Stock Outward List</h2>
          <p className="text-sm text-gray-600">All outgoing stock items.</p>
        </div>

        <button
          onClick={() => router.push("/stock/outward/add")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Add Stock Outward
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="flex items-center gap-2">
          Show
          <select
            className="border rounded px-2 py-1"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 30].map((size) => (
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
              <tr
                key={row.id}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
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
      <div className="flex items-center justify-between mt-4 text-sm">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </button>

        <span>
          Page <strong>{table.getState().pagination.pageIndex + 1}</strong>
        </span>

        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </button>
      </div>
    </Card>
  );
}
