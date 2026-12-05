import { NextResponse } from "next/server";
import { getCurrentUser } from "./session";

export async function requireExportUser() {
  const user = await getCurrentUser();
  if (!user) return { user: null, denied: new NextResponse("Sign in required.", { status: 401 }) };
  return { user, denied: null };
}

export function csvResponse(filename: string, body: string) {
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
