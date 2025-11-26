"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function AddSupplier() {
  return (
    <Card className="p-6 shadow-md">
      <h2 className="text-xl font-semibold border-b pb-3">Add Supplier</h2>

      <CardContent className="space-y-6 pt-6">
        {/* Name */}
        <div className="grid gap-3">
          <Label>Supplier Name</Label>
          <Input placeholder="Enter supplier name" />
        </div>

        {/* Company */}
        <div className="grid gap-3">
          <Label>Company Name</Label>
          <Input placeholder="Enter company name" />
        </div>

        {/* Email & Phone */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-3">
            <Label>Email</Label>
            <Input type="email" placeholder="Email address" />
          </div>

          <div className="grid gap-3">
            <Label>Phone Number</Label>
            <Input placeholder="Phone Number" />
          </div>
        </div>

        {/* Address */}
        <div className="grid gap-3">
          <Label>Address</Label>
          <Textarea placeholder="Full address..." />
        </div>

        {/* Status */}
        <div className="grid gap-3">
          <Label>Status</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Add Supplier
          </Button>

          <Button variant="outline">Reset</Button>
        </div>
      </CardContent>
    </Card>
  );
}
