import { NextRequest, NextResponse } from "next/server";
import { getSubmissions } from "@/lib/kv";

export async function POST(req: NextRequest) {
  const { password, formId } = await req.json();
  const adminPassword = process.env.FORM_ADMIN_PASSWORD || "changeme123";

  if (!formId || !password) {
    return NextResponse.json({ error: "Missing formId or password" }, { status: 400 });
  }

  if (password !== adminPassword) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  try {
    const submissions = await getSubmissions(formId);
    return NextResponse.json({ token: "authenticated", submissions });
  } catch {
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 });
  }
}
