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
import { useRouter } from "next/navigation";

import { Eye, Pen, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

type Product = {
  id: string;
  image: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  price: string;
};

const PRODUCTS: Product[] = [
  {
    id: "1",
    image: "https://github.com/shadcn.png",
    name: "Wireless Mouse",
    sku: "MOU-001",
    category: "Electronics",
    stock: 120,
    price: "$29.99",
  },
  {
    id: "2",
    image: "https://github.com/shadcn.png",
    name: "Mechanical Keyboard",
    sku: "KEY-002",
    category: "Electronics",
    stock: 75,
    price: "$89.99",
  },
  {
    id: "3",
    image: "https://github.com/shadcn.png",
    name: "Office Chair",
    sku: "CHA-003",
    category: "Furniture",
    stock: 40,
    price: "$149.00",
  },
  {
    id: "4",
    image: "https://github.com/shadcn.png",
    name: "Water Bottle",
    sku: "BOT-004",
    category: "Accessories",
    stock: 300,
    price: "$9.99",
  },
];

export function ProductListTable() {
  const router = useRouter();

  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState("");

  const columns: ColumnDef<Product>[] = [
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
          className="h-12 w-12 rounded-md object-cover border"
          alt="product"
        />
      ),
    },

    { accessorKey: "name", header: "Product Name" },
    { accessorKey: "sku", header: "SKU" },
    { accessorKey: "category", header: "Category" },

    {
      accessorKey: "stock",
      header: "Stock",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            row.original.stock > 50
              ? "bg-green-100 text-green-700"
              : row.original.stock > 0
              ? "bg-yellow-100 text-yellow-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {row.original.stock}
        </span>
      ),
    },

    { accessorKey: "price", header: "Price" },

    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push(`/products/${row.original.id}`)}
            className="bg-blue-500 p-1 rounded text-white"
          >
            <Eye size={14} />
          </button>

          <button
            onClick={() => router.push(`/products/edit/${row.original.id}`)}
            className="bg-green-500 p-1 rounded text-white"
          >
            <Pen size={14} />
          </button>

          <button className="bg-red-500 p-1 rounded text-white">
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: PRODUCTS,
    columns,
    state: { sorting, globalFilter: filtering },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <Card className="p-6 shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-sm text-gray-500">
            View, manage, and control all products in inventory.
          </p>
        </div>

        <button
          onClick={() => router.push("/products/add")}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          + Add Product
        </button>
      </div>

      {/* Filters */}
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
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100 text-xs uppercase">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 cursor-pointer select-none"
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

        <p>
          Page <strong>{table.getState().pagination.pageIndex + 1}</strong>
        </p>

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
