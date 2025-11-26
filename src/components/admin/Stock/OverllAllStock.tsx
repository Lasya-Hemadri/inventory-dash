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
import { Eye, Pen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";

type StockItem = {
  id: string;
  image: string;
  name: string;
  sku: string;
  stockIn: number;
  stockOut: number;
  currentStock: number;
  supplier: string;
  updatedAt: string;
};

const STOCK_DATA: StockItem[] = [
  {
    id: "1",
    image: "https://github.com/shadcn.png",
    name: "Wireless Mouse",
    sku: "MOU-001",
    stockIn: 50,
    stockOut: 10,
    currentStock: 40,
    supplier: "TechMart",
    updatedAt: "2025-02-18",
  },
  {
    id: "2",
    image: "https://github.com/shadcn.png",
    name: "Keyboard",
    sku: "KEY-002",
    stockIn: 100,
    stockOut: 20,
    currentStock: 80,
    supplier: "OfficeSupplies Co.",
    updatedAt: "2025-02-17",
  },
  {
    id: "3",
    image: "https://github.com/shadcn.png",
    name: "Office Chair",
    sku: "CHA-003",
    stockIn: 30,
    stockOut: 5,
    currentStock: 25,
    supplier: "FurniWorld",
    updatedAt: "2025-02-15",
  },
];

export function StockTable() {
  const router = useRouter();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState("");

  const columns: ColumnDef<StockItem>[] = [
    // checkbox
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

    // Image
    {
      accessorKey: "image",
      header: "Image",
      cell: ({ row }) => (
        <img
          src={row.original.image}
          className="h-12 w-12 rounded-md object-cover border"
          alt="product"
        />
      ),
    },

    { accessorKey: "name", header: "Product Name" },
    { accessorKey: "sku", header: "SKU" },

    // STOCK IN
    {
      accessorKey: "stockIn",
      header: "Stock In",
      cell: ({ row }) => (
        <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs">
          +{row.original.stockIn}
        </span>
      ),
    },

    // STOCK OUT
    {
      accessorKey: "stockOut",
      header: "Stock Out",
      cell: ({ row }) => (
        <span className="px-2 py-1 rounded bg-red-100 text-red-700 text-xs">
          -{row.original.stockOut}
        </span>
      ),
    },

    // CURRENT STOCK
    {
      accessorKey: "currentStock",
      header: "Current Stock",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            row.original.currentStock > 50
              ? "bg-green-100 text-green-700"
              : row.original.currentStock > 10
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {row.original.currentStock}
        </span>
      ),
    },

    { accessorKey: "supplier", header: "Supplier" },
    { accessorKey: "updatedAt", header: "Updated On" },

    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push(`/stock/view/${row.original.id}`)}
            className="bg-blue-500 p-1 rounded text-white"
          >
            <Eye size={14} />
          </button>

          <button
            onClick={() => router.push(`/stock/edit/${row.original.id}`)}
            className="bg-green-500 p-1 rounded text-white"
          >
            <Pen size={14} />
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: STOCK_DATA,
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
          <h2 className="text-xl font-semibold">Stock Overview</h2>
          <p className="text-sm text-gray-500">
            Summary of stock in inventory.
          </p>
        </div>

        <button
          onClick={() => router.push("/stock/inward")}
          className="bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700"
        >
          + Add Stock In
        </button>
      </div>

      {/* FILTER SECTION */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="flex items-center gap-2">
          Show
          <select
            className="border rounded px-2 py-1"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 30, 50].map((size) => (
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
