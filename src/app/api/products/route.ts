" u";
import { NextResponse } from "next/server";

let products = [
  {
    id: "1",
    name: "Wireless Mouse",
    sku: "MOU-001",
    price: 1500,
    cost: 900,
    quantity: 40,
  },
];

// GET PRODUCTS
export async function GET() {
  return NextResponse.json(products);
}

// ADD PRODUCT
export async function POST(req: Request) {
  const body = await req.json();
  const newProduct = { id: Date.now().toString(), ...body };
  products.push(newProduct);
  return NextResponse.json(newProduct);
}
