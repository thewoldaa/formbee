export async function sendNotification(
  formId: string,
  data: Record<string, unknown>
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const notifyTo = process.env.RESEND_NOTIFY_EMAIL;

  if (!apiKey || !notifyTo) return;

  const fields = Object.entries(data)
    .filter(([k]) => !k.startsWith("_"))
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: notifyTo,
      subject: `New Form Submission - ${formId}`,
      text: `You received a new submission for form "${formId}":\n\n${fields}`,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error("Resend error:", err);
  }
}
