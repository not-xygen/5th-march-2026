import { NextResponse } from "next/server";

const COOKIE_NAME = "bouquet_unlocked";
const ERROR_MESSAGE = "Hmm, bukan yang bersangkutan ih! Hush Hush. Atau coba lagi??";

export async function POST(request: Request) {
  const configuredEmail = process.env.BOUQUET_EMAIL?.trim().toLowerCase();

  if (!configuredEmail) {
    return NextResponse.json(
      { error: "Server belum dikonfigurasi untuk verifikasi email." },
      { status: 500 }
    );
  }

  let email = "";

  try {
    const payload = (await request.json()) as { email?: unknown };
    email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  } catch {
    return NextResponse.json({ error: "Format request tidak valid." }, { status: 400 });
  }

  if (!email || email !== configuredEmail) {
    return NextResponse.json({ error: ERROR_MESSAGE }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
