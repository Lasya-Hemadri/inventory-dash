import { NextResponse } from "next/server";

let suppliers = [
  {
    id: "1",
    name: "TechMart",
    email: "contact@techmart.com",
    phone: "9876543210",
  },
];

export async function GET() {
  return NextResponse.json(suppliers);
}

export async function POST(req: Request) {
  const data = await req.json();
  const newSupplier = { id: Date.now().toString(), ...data };
  suppliers.push(newSupplier);
  return NextResponse.json(newSupplier);
}
