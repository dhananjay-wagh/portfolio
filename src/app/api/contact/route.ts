import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";

// Same-origin forwarder: the browser POSTs here (no CORS, no tracker
// blocking on formspree.io), and the server relays to Formspree where the
// response can always be read. Returns a truthful ok/false the UI can trust.
export async function POST(req: Request) {
  try {
    const body = await req.formData();
    const res = await fetch(`https://formspree.io/f/${profile.formspreeFormId}`, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
