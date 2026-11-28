import { NextResponse } from "next/server";
export async function GET(_request: Request) { return NextResponse.json({ error: "Pembayaran online belum tersedia." }, { status: 404 }); }
