import { NextResponse } from "next/server";

interface Lead { name?: string; email?: string; company?: string; phone?: string; type?: string; address?: string; message?: string }

/** Demo endpoint. Replace the console.log with your CRM, email or database call. */
export async function POST(req: Request) {
  let body: Lead;
  try { body = (await req.json()) as Lead; } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  const name = body.name?.trim();
  const email = body.email?.trim();
  if (!name || !email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter your name and a valid email address." }, { status: 422 });
  }
  console.log("[lead]", { name, email, company: body.company, type: body.type });
  return NextResponse.json({ ok: true });
}
