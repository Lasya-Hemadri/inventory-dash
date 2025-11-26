"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function StockInwardForm() {
  const [qty, setQty] = useState("");

  return (
    <Card className="p-6 shadow-md">
      <h2 className="text-xl font-semibold border-b pb-3">Add Stock Inward</h2>

      <CardContent className="space-y-6 pt-6">
        {/* Select Product */}
        <div className="grid gap-3">
          <Label>Select Product</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Choose product" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Wireless Mouse</SelectItem>
              <SelectItem value="2">Keyboard</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Supplier */}
        <div className="grid gap-3">
          <Label>Supplier</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Choose supplier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sup1">TechMart</SelectItem>
              <SelectItem value="sup2">Office Supplies Co.</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Quantity */}
        <div className="grid gap-3">
          <Label>Quantity Received</Label>
          <Input
            type="number"
            placeholder="Enter quantity"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>

        {/* Invoice No */}
        <div className="grid gap-3">
          <Label>Invoice Number (optional)</Label>
          <Input placeholder="Example: INV-2024-001" />
        </div>

        {/* Notes */}
        <div className="grid gap-3">
          <Label>Notes</Label>
          <Textarea placeholder="Additional details..." />
        </div>

        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          Add Stock Inward
        </Button>
      </CardContent>
    </Card>
  );
}
