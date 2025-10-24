import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken")?.value || null;
  const refreshToken = req.cookies.get("refreshToken")?.value || null;
  const role = req.cookies.get("role")?.value || null;

  return NextResponse.json(
    { accessToken, refreshToken, role },
    { status: 200 }
  );
}
