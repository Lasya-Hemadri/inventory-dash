"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

export default function AddItem() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    (document.getElementById("product-image") as HTMLInputElement).value = "";
  };

  return (
    <div className="p-6">
      <Card className="shadow-md">
        {/* Header */}
        <div className="border-b px-6 py-4 text-xl font-semibold">
          Add Product
        </div>

        <CardContent className="p-6">
          <form className="space-y-6">
            {/* Row 1 - Product Type */}
            <div className="grid gap-3">
              <Label>Product Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Product</SelectItem>
                  <SelectItem value="combo">Combo Product</SelectItem>
                  <SelectItem value="digital">Digital Product</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Row 2 - Name + Code */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <Label>Name</Label>
                <Input placeholder="Enter product name" />
              </div>

              <div className="flex flex-col gap-3">
                <Label>SKU / Code</Label>
                <Input placeholder="Unique product code (e.g., MOU-101)" />
              </div>
            </div>

            {/* Row 3 - Barcode + Category */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <Label>Barcode Symbology</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Barcode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ean13">EAN-13</SelectItem>
                    <SelectItem value="code128">Code 128</SelectItem>
                    <SelectItem value="qr">QR Code</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-3">
                <Label>Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                    <SelectItem value="furniture">Furniture</SelectItem>
                    <SelectItem value="clothing">Clothing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Row 4 - Cost + Price */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <Label>Cost</Label>
                <Input type="number" placeholder="Enter cost price" />
              </div>

              <div className="flex flex-col gap-3">
                <Label>Price</Label>
                <Input type="number" placeholder="Enter selling price" />
              </div>
            </div>

            {/* Row 5 - Tax Method */}
            <div className="grid gap-3">
              <Label>Tax Method</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Tax Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exclusive">
                    Exclusive (GST extra)
                  </SelectItem>
                  <SelectItem value="inclusive">
                    Inclusive (GST included)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Row 6 - Quantity */}
            <div className="grid gap-3">
              <Label>Quantity</Label>
              <Input type="number" placeholder="Enter available quantity" />
            </div>

            {/* Row 7 - Image Upload */}
            <div className="grid gap-3">
              <Label>Product Image</Label>
              <div className="relative">
                <input
                  id="product-image"
                  type="file"
                  accept="image/*"
                  className="border p-2 rounded w-full"
                  onChange={handleFileChange}
                />
                {file && (
                  <button
                    type="button"
                    className="absolute top-2 right-3 text-red-500 text-lg"
                    onClick={removeFile}
                  >
                    ×
                  </button>
                )}
              </div>
              {file && (
                <p className="text-sm text-gray-600">Selected: {file.name}</p>
              )}
            </div>

            {/* Row 8 - Description */}
            <div className="grid gap-3">
              <Label>Description / Product Details</Label>
              <Textarea
                className="h-32"
                placeholder="Enter product description or details..."
              />
            </div>
          </form>

          {/* Buttons */}
          <div className="flex gap-4 pt-6">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Add Product
            </Button>

            <Button variant="outline">Reset</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
