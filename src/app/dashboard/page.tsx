"use client";

import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [formId, setFormId] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sessionToken, setSessionToken] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get("form") || "";
    setFormId(f);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/dashboard/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, formId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      setAuthenticated(true);
      setSessionToken(data.token);
      setSubmissions(data.submissions || []);
    } catch {
      setError("Failed to connect");
    } finally {
      setLoading(false);
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString();
  }

  function getVisibleKeys(submissions: Record<string, unknown>[]) {
    if (submissions.length === 0) return [];
    const keys = new Set<string>();
    for (const s of submissions) {
      for (const k of Object.keys(s)) {
        if (k !== "id" && !k.startsWith("_")) keys.add(k);
      }
    }
    return Array.from(keys);
  }

  if (!authenticated) {
    return (
      <div className="container-sm py-16">
        <div className="bg-white border rounded-xl p-8">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-500">Enter your form ID and admin password to view submissions.</p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Form ID</label>
              <input
                type="text"
                value={formId}
                onChange={(e) => setFormId(e.target.value)}
                placeholder="contact"
                className="w-full mt-1 border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full mt-1 border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading || !formId || !password}
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Loading..." : "View Submissions"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const keys = getVisibleKeys(submissions);

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Submissions: {formId}</h1>
        <button
          onClick={() => { setAuthenticated(false); setSessionToken(""); }}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Logout
        </button>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center text-gray-500">
          No submissions yet. Add this to your HTML:
          <pre className="mt-4 bg-gray-50 border rounded-lg p-4 text-left text-sm">
            {`<form action="/api/submit/${formId}" method="POST">\n  ...\n</form>`}
          </pre>
        </div>
      ) : (
        <div className="bg-white border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50 text-left">
                  <th className="px-4 py-3 font-medium text-gray-600">#</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Date</th>
                  {keys.map((k) => (
                    <th key={k} className="px-4 py-3 font-medium text-gray-600 capitalize">{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                      {formatDate(sub._submittedAt as string)}
                    </td>
                    {keys.map((k) => (
                      <td key={k} className="px-4 py-3 max-w-xs truncate">{String(sub[k] || "")}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
