import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

// Pembatasan kecepatan sederhana per IP (maks 3 pesan per 60 detik)
const rateMap = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 3;

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const space = body?.space === "boys" ? "boys" : "girls";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const honeypot = typeof body?.website === "string" ? body.website.trim() : "";

    // Honeypot anti-bot: jika field tersembunyi terisi, abaikan diam-diam
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!message) {
      return NextResponse.json(
        { error: "Pesan masih kosong. Tulis dulu ya." },
        { status: 400 }
      );
    }

    if (message.length > 280) {
      return NextResponse.json(
        { error: "Pesan maksimal 280 karakter." },
        { status: 400 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Terlalu cepat mengirim pesan. Tunggu sekitar 1 menit lalu coba lagi." },
        { status: 429 }
      );
    }

    const supabase = await createClient();
    const { error } = await supabase.from("ngl_messages").insert({
      space,
      message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Gagal menyimpan pesan. Coba lagi nanti." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
