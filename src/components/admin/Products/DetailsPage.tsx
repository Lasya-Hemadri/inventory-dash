"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Package, ArrowLeft, Pen } from "lucide-react";

type Product = {
  id: string;
  name: string;
  sku: string;
  price: number;
  cost: number;
  quantity: number;
};

export default function ProductDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProduct = async () => {
    try {
      const res = await fetch("/api/products");
      const data: Product[] = await res.json();
      const found = data.find((p) => p.id === id) || null;
      setProduct(found);
    } catch (error) {
      console.error("Error loading product:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-center text-sm text-gray-500">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back
          </Button>
        </div>
        <Card className="p-6">
          <p className="text-center text-gray-500">Product not found.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Top actions */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.back()}
          className="flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Back
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
          onClick={() => router.push(`/products/edit/${product.id}`)}
        >
          <Pen size={16} />
          Edit Product
        </Button>
      </div>

      {/* Content */}
      <Card className="p-6 shadow-md">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
            <Package size={20} className="text-blue-600" />
          </div>
          <div>
            <h1 className="text-xl font-semibold">{product.name}</h1>
            <p className="text-xs text-gray-500">
              Product details & stock info
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Field label="Product Name" value={product.name} />
            <Field label="SKU / Code" value={product.sku} />
            <Field label="Cost Price" value={`₹ ${product.cost}`} />
            <Field label="Selling Price" value={`₹ ${product.price}`} />
          </div>

          <div className="space-y-3">
            <div className="flex flex-col gap-1">
              <Label className="text-xs text-gray-500">Current Stock</Label>
              <span
                className={`inline-flex px-3 py-1 rounded-full text-xs font-medium w-fit ${
                  product.quantity > 50
                    ? "bg-green-100 text-green-700"
                    : product.quantity > 10
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {product.quantity} units
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <Label className="text-xs text-gray-500">Status</Label>
              <span className="text-sm">
                {product.quantity > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <Label className="text-xs text-gray-500">{label}</Label>
      <span className="text-sm text-gray-800">{value}</span>
    </div>
  );
}
