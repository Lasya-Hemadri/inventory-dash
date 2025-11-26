import { NextRequest, NextResponse } from "next/server";

// Types local to THIS file
type OutwardEntry = {
  id: string;
  productId: string;
  issuedTo: string;
  qty: number;
  purpose?: string;
  date: string;
};

// In-memory list (demo only)
const outwardEntries: OutwardEntry[] = [];

// GET: list all outward entries
export async function GET() {
  return NextResponse.json(outwardEntries);
}

// POST: add one outward entry
export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    productId: string;
    issuedTo: string;
    qty: number;
    purpose?: string;
  };

  const entry: OutwardEntry = {
    id: Date.now().toString(),
    productId: body.productId,
    issuedTo: body.issuedTo,
    qty: Number(body.qty),
    purpose: body.purpose,
    date: new Date().toISOString(),
  };

  outwardEntries.push(entry);

  return NextResponse.json({ success: true, entry });
}
