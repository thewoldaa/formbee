import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Announcing FormBee — Open Source Alternative to Formspree",
  description:
    "Why I built a self-hosted form backend that costs nothing to run. Deploy on Vercel in 2 minutes, own your data, no vendor lock-in.",
  openGraph: {
    title: "Announcing FormBee",
    description:
      "Self-hosted, open-source form backend. Deploy on Vercel in 2 minutes.",
    type: "article",
    publishedTime: "2026-07-11",
  },
};

export default function Post() {
  return (
    <article className="container py-12">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Announcing FormBee — An Open Source Alternative to Formspree
          </h1>
          <div className="mt-3 flex items-center gap-3 text-sm text-gray-500">
            <time dateTime="2026-07-11">July 11, 2026</time>
            <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">open-source</span>
            <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">forms</span>
            <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">nextjs</span>
          </div>
        </header>

        <div className="prose prose-gray max-w-none space-y-5 text-[15px] leading-7 text-gray-700">
          <p>
            Every developer has been there. You build a beautiful contact form, add validation, style it
            perfectly—then you need somewhere to send the data. Formspree and Formbold work, but they
            charge monthly fees, limit submissions, and lock your data behind their API.
          </p>

          <p>
            <strong>FormBee is the opposite.</strong> It is a free, open-source form backend you deploy
            yourself. No monthly fee, no submission limits, no vendor lock-in. Your data lives in your
            own Redis instance. You own it.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Why Not Just Use Formspree?</h2>

          <p>
            Formspree is great for simple contact forms. But as soon as you have multiple forms,
            need webhooks, or want full control—the Pro plan costs $14/month. For a side project or
            internal tool, that adds up fast. FormBee costs whatever your Vercel + Upstash free tier
            gives you, which is usually nothing.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">How It Works</h2>

          <p>Three steps:</p>

          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Deploy</strong> FormBee to Vercel (2 clicks, it is pre-configured).
            </li>
            <li>
              <strong>Point your form</strong> at <code className="text-sm bg-gray-100 px-1 py-0.5 rounded">/api/submit/your-form-id</code>.
            </li>
            <li>
              <strong>Check submissions</strong> at <code className="text-sm bg-gray-100 px-1 py-0.5 rounded">/dashboard?form=your-form-id</code>.
            </li>
          </ol>

          <pre className="bg-gray-50 border rounded-lg p-4 overflow-x-auto text-sm mt-4">
{`<form action="https://formbee.vercel.app/api/submit/contact" method="POST">
  <input type="text" name="name" required />
  <input type="email" name="email" required />
  <textarea name="message"></textarea>
  <button type="submit">Send</button>
</form>`}
          </pre>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Features</h2>

          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Zero config</strong>—POST any form, JSON or URL-encoded, it just works.</li>
            <li><strong>Self-hosted</strong>—your data, your Redis, your rules.</li>
            <li><strong>Dashboard</strong>—password-protected view of all submissions.</li>
            <li><strong>Email notifications</strong>—get an email when someone submits (via Resend).</li>
            <li><strong>CORS-friendly</strong>—works from any domain.</li>
            <li><strong>MIT license</strong>—fork it, modify it, sell it. No restrictions.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8">What It Costs</h2>

          <p>
            FormBee itself is free (MIT). The infrastructure:
          </p>

          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Vercel</strong>—free tier (100 GB bandwidth, plenty for forms).</li>
            <li><strong>Upstash Redis</strong>—free tier (10 MB storage, ~10k form submissions).</li>
            <li><strong>Resend</strong>—free tier (100 emails/day).</li>
          </ul>

          <p>
            Total: <strong>$0/month</strong> for most use cases.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Get Started</h2>

          <p>
            Deploy your own instance in 2 minutes:
          </p>

          <ol className="list-decimal pl-6 space-y-2">
            <li>Fork <a href="https://github.com/thewoldaa/formbee" className="text-blue-600 underline">github.com/thewoldaa/formbee</a></li>
            <li>Click Deploy on Vercel</li>
            <li>Add your Upstash Redis URL + Resend API key in environment variables</li>
          </ol>

          <p className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-4 text-blue-700">
            <strong>Support the project:</strong> Star on GitHub, share with a friend, or sponsor on
            GitHub Sponsors. Every bit helps an open-source project grow.
          </p>
        </div>
      </div>
    </article>
  );
}
