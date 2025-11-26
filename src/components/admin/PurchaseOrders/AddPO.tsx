"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function AddPO() {
  const [items, setItems] = useState([
    { id: 1, product: "", qty: "", price: "" },
  ]);

  const addRow = () => {
    setItems([...items, { id: Date.now(), product: "", qty: "", price: "" }]);
  };

  return (
    <Card className="p-6 shadow-md">
      <h2 className="text-xl font-semibold border-b pb-3">
        Create Purchase Order
      </h2>

      <CardContent className="space-y-6 pt-6">
        {/* Supplier */}
        <div className="grid gap-3">
          <Label>Supplier</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select supplier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sup1">TechMart</SelectItem>
              <SelectItem value="sup2">Office Supplies Co.</SelectItem>
              <SelectItem value="sup3">FurniWorld</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* PO Date */}
        <div className="grid gap-3">
          <Label>Order Date</Label>
          <Input type="date" />
        </div>

        {/* PRODUCT TABLE */}
        <div className="border rounded-md p-4">
          <h3 className="font-medium mb-4">Order Items</h3>

          {items.map((row, index) => (
            <div
              key={row.id}
              className="grid grid-cols-3 gap-4 mb-4 items-center"
            >
              {/* Product */}
              <div className="flex flex-col gap-2">
                <Label>Product</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="p1">Wireless Mouse</SelectItem>
                    <SelectItem value="p2">Keyboard</SelectItem>
                    <SelectItem value="p3">Office Chair</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity */}
              <div className="flex flex-col gap-2">
                <Label>Qty</Label>
                <Input type="number" placeholder="0" />
              </div>

              {/* Price */}
              <div className="flex flex-col gap-2">
                <Label>Unit Price</Label>
                <Input type="number" placeholder="₹0" />
              </div>
            </div>
          ))}

          <Button onClick={addRow} variant="outline" className="mt-2">
            + Add Item
          </Button>
        </div>

        {/* Notes */}
        <div className="grid gap-3">
          <Label>Notes / Terms</Label>
          <Textarea placeholder="Enter terms or notes..." />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <Button className="bg-blue-600 text-white hover:bg-blue-700">
            Create PO
          </Button>

          <Button variant="outline">Reset</Button>
        </div>
      </CardContent>
    </Card>
  );
}
