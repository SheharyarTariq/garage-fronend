import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { access, refresh, role, remember } = await req.json();
    const res = NextResponse.json({ message: "Tokens set successfully" }, { status: 200 });

    const cookieBase = {
      httpOnly: true as const,
      secure: false as const,
      sameSite: "lax" as const,
      path: "/",
    };

    res.cookies.set("accessToken", access, {
      ...cookieBase,
      ...(remember ? { maxAge: 60 * 60 * 24 * 30 } : {}),
    });

    res.cookies.set("refreshToken", refresh, {
      ...cookieBase,
      ...(remember ? { maxAge: 60 * 60 * 24 * 30 } : {}),
    });

    res.cookies.set("role", role, {
      ...cookieBase,
      ...(remember ? { maxAge: 60 * 60 * 24 * 30 } : {}),
    });

    return res;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
