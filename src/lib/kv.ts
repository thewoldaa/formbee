const url = process.env.UPSTASH_REDIS_REST_URL || "";
const token = process.env.UPSTASH_REDIS_REST_TOKEN || "";

async function cmd(command: string, ...args: unknown[]) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ command, args }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

export async function saveSubmission(
  formId: string,
  submission: Record<string, unknown>
) {
  const id = crypto.randomUUID();
  const submissionData = { id, ...submission, _submittedAt: new Date().toISOString() };
  await cmd("HSET", `forms:${formId}`, id, JSON.stringify(submissionData));
  await cmd("ZADD", `forms:${formId}:list`, Date.now(), id);
  return submissionData;
}

export async function getSubmissions(formId: string) {
  const ids = await cmd("ZREVRANGE", `forms:${formId}:list`, 0, -1);
  if (!ids || ids.length === 0) return [];
  const items = await cmd("HMGET", `forms:${formId}`, ...ids);
  return items
    .filter(Boolean)
    .map((item: string) => JSON.parse(item))
    .sort(
      (a: Record<string, string>, b: Record<string, string>) =>
        new Date(b._submittedAt).getTime() - new Date(a._submittedAt).getTime()
    );
}

export async function deleteSubmission(formId: string, id: string) {
  await cmd("HDEL", `forms:${formId}`, id);
  await cmd("ZREM", `forms:${formId}:list`, id);
}
