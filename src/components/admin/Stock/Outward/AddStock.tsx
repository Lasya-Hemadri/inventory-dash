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

export default function StockOutwardForm() {
  const [qty, setQty] = useState("");

  return (
    <Card className="p-6 shadow-md">
      <h2 className="text-xl font-semibold border-b pb-3">Add Stock Outward</h2>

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

        {/* Customer / Department */}
        <div className="grid gap-3">
          <Label>Issued To</Label>
          <Input placeholder="Customer / Department Name" />
        </div>

        {/* Quantity */}
        <div className="grid gap-3">
          <Label>Quantity Issued</Label>
          <Input
            type="number"
            placeholder="Enter quantity"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
          />
        </div>

        {/* Purpose */}
        <div className="grid gap-3">
          <Label>Purpose</Label>
          <Textarea placeholder="Sales / Damage / Internal Use" />
        </div>

        <Button className="bg-green-600 hover:bg-green-700 text-white">
          Add Stock Outward
        </Button>
      </CardContent>
    </Card>
  );
}
