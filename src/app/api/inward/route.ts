import { NextRequest, NextResponse } from "next/server";

type InwardEntry = {
  id: string;
  productId: string;
  supplierId: string;
  qty: number;
  invoice?: string;
  notes?: string;
  date: string;
};

const inwardEntries: InwardEntry[] = [];

export async function GET() {
  return NextResponse.json(inwardEntries);
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    productId: string;
    supplierId: string;
    qty: number;
    invoice?: string;
    notes?: string;
  };

  const entry: InwardEntry = {
    id: Date.now().toString(),
    productId: body.productId,
    supplierId: body.supplierId,
    qty: Number(body.qty),
    invoice: body.invoice,
    notes: body.notes,
    date: new Date().toISOString(),
  };

  inwardEntries.push(entry);

  return NextResponse.json({ success: true, entry });
}
