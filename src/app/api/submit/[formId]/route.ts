import { NextRequest, NextResponse } from "next/server";
import { saveSubmission } from "@/lib/kv";
import { sendNotification } from "@/lib/email";

const ALLOWED_ORIGINS = ["*"];

function getCorsHeaders(origin: string | null) {
  if (ALLOWED_ORIGINS[0] === "*") {
    return {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
  }
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export async function OPTIONS(req: NextRequest) {
  const origin = req.headers.get("origin");
  return NextResponse.json({}, { headers: getCorsHeaders(origin) });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ formId: string }> }
) {
  const { formId } = await params;
  const origin = req.headers.get("origin");

  try {
    let data: Record<string, unknown>;
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      data = await req.json();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await req.formData();
      data = Object.fromEntries(formData.entries()) as Record<string, unknown>;
    } else {
      const formData = await req.formData();
      data = Object.fromEntries(formData.entries()) as Record<string, unknown>;
    }

    if (!formId || formId.length < 2) {
      return NextResponse.json(
        { error: "Invalid form ID" },
        { status: 400, headers: getCorsHeaders(origin) }
      );
    }

    const submission = await saveSubmission(formId, data);

    await sendNotification(formId, data);

    return NextResponse.json(
      { success: true, id: submission.id },
      { status: 200, headers: getCorsHeaders(origin) }
    );
  } catch (err) {
    console.error("Form submission error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500, headers: getCorsHeaders(origin) }
    );
  }
}
