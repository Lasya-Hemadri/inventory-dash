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

type InwardItem = {
  id: string;
  image: string;
  product: string;
  supplier: string;
  qty: number;
  invoice: string;
  date: string;
  notes?: string;
};

const INWARD_DATA: InwardItem[] = [
  {
    id: "1",
    image: "https://github.com/shadcn.png",
    product: "Wireless Mouse",
    supplier: "TechMart",
    qty: 50,
    invoice: "INV-001",
    date: "2025-02-18",
    notes: "New stock batch",
  },
  {
    id: "2",
    image: "https://github.com/shadcn.png",
    product: "Keyboard",
    supplier: "Office Supplies Co.",
    qty: 100,
    invoice: "INV-002",
    date: "2025-02-17",
  },
];

export default function StockInwardList() {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState("");

  const columns: ColumnDef<InwardItem>[] = [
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
          className="h-12 w-12 rounded-md border object-cover"
          alt="product"
        />
      ),
    },

    { accessorKey: "product", header: "Product" },
    { accessorKey: "supplier", header: "Supplier" },

    {
      accessorKey: "qty",
      header: "Qty",
      cell: ({ row }) => (
        <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700">
          +{row.original.qty}
        </span>
      ),
    },

    { accessorKey: "invoice", header: "Invoice No." },
    { accessorKey: "date", header: "Date" },

    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          onClick={() => router.push(`/stock/inward/view/${row.original.id}`)}
          className="bg-blue-500 p-1 rounded text-white"
        >
          <Eye size={14} />
        </button>
      ),
    },
  ];

  const table = useReactTable({
    data: INWARD_DATA,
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
          <h2 className="text-xl font-semibold">Stock Inward List</h2>
          <p className="text-sm text-gray-600">All incoming stock items.</p>
        </div>

        <button
          onClick={() => router.push("/stock/inward/add")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Add Stock Inward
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
