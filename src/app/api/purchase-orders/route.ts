import { NextRequest, NextResponse } from "next/server";

// Types local to THIS file
type PurchaseOrder = {
  id: string;
  poNumber: string;
  supplierId: string;
  totalAmount: number;
  status: "Pending" | "Completed" | "Cancelled";
  date: string;
};

// In-memory list (demo only)
const purchaseOrders: PurchaseOrder[] = [];

// GET: list all POs
export async function GET() {
  return NextResponse.json(purchaseOrders);
}

// POST: create a PO
export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    poNumber: string;
    supplierId: string;
    totalAmount: number;
  };

  const po: PurchaseOrder = {
    id: Date.now().toString(),
    poNumber: body.poNumber,
    supplierId: body.supplierId,
    totalAmount: Number(body.totalAmount),
    status: "Pending",
    date: new Date().toISOString(),
  };

  purchaseOrders.push(po);

  return NextResponse.json(po);
}
