import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";

type ConsultationPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as ConsultationPayload | null;

  if (!payload?.name || !payload?.email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  try {
    const supabase = getServerSupabase();
    const { error } = await supabase.from("consultations").insert({
      name: payload.name,
      email: payload.email,
      phone: payload.phone ?? null,
      service: payload.service ?? null,
      message: payload.message ?? null,
      source: "website"
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Supabase is not configured yet. Add the keys from .env.example." },
      { status: 500 }
    );
  }
}
