export default function Home() {
  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold sm:text-5xl tracking-tight">
          Open Source Form Backend — Free Alternative to Formspree
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
          Self-host your form submissions. No account needed. Just <code className="text-sm bg-gray-100 px-1.5 py-0.5 rounded">POST /api/submit/your-form</code> and you are done.
        </p>

        <p className="mt-4 text-sm text-gray-500 max-w-xl mx-auto">
          FormBee is a <strong>free, open-source form backend</strong> that replaces Formspree,
          Formbold, Web3Forms, and other paid form API services. Deploy on Vercel in 2 minutes.
          Your data stays in your own Redis database.
        </p>

        <div className="mt-10 bg-white border rounded-xl p-6 text-left">
          <h2 className="font-semibold mb-4">Quick Start — Form Endpoint in 30 Seconds</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-500 mb-1">Add this HTML to your site. That is it.</p>
              <pre className="bg-gray-50 border rounded-lg p-4 overflow-x-auto text-sm">
{`<form action="https://formbee.vercel.app/api/submit/contact" method="POST">
  &lt;input type="text" name="name" placeholder="Your Name" required /&gt;
  &lt;input type="email" name="email" placeholder="Your Email" required /&gt;
  &lt;textarea name="message" placeholder="Message"&gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Send&lt;/button&gt;
&lt;/form>`}
              </pre>
            </div>
            <div>
              <p className="text-gray-500 mb-1">View submissions in the dashboard:</p>
              <pre className="bg-gray-50 border rounded-lg p-4 text-sm">
                https://formbee.vercel.app/dashboard?form=contact
              </pre>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3 text-left">
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold">Zero Configuration</h3>
            <p className="mt-1 text-sm text-gray-500">Just POST to any endpoint. No SDK, no API key, no setup. Accepts JSON and form-urlencoded.</p>
          </div>
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold">Self-Hosted Form Backend</h3>
            <p className="mt-1 text-sm text-gray-500">Deploy on Vercel in 2 minutes. Your data lives in your Upstash Redis — you stay in control.</p>
          </div>
          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold">Free & Open Source</h3>
            <p className="mt-1 text-sm text-gray-500">MIT license. No hidden limits, no submission caps, no monthly fees. Sponsor on GitHub to support development.</p>
          </div>
        </div>

        <div className="mt-10 bg-gray-50 border rounded-xl p-6 text-left">
          <h2 className="font-semibold mb-3">Why FormBee?</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><strong>No monthly fees</strong> — Formspree charges $14/month for Pro. FormBee costs $0 on Vercel free tier.</li>
            <li><strong>No data lock-in</strong> — Your submissions go to your Redis. Export anytime via the REST API.</li>
            <li><strong>Multiple forms</strong> — Use any form ID: <code className="text-xs bg-gray-200 px-1 rounded">/api/submit/contact</code>, <code className="text-xs bg-gray-200 px-1 rounded">/api/submit/newsletter</code>, <code className="text-xs bg-gray-200 px-1 rounded">/api/submit/feedback</code>.</li>
            <li><strong>Email notifications</strong> — Get an email when someone submits a form (via Resend free tier).</li>
            <li><strong>Password-protected dashboard</strong> — View all submissions in a clean table.</li>
          </ul>
        </div>

        <div className="mt-10">
          <a
            href="https://github.com/thewoldaa/formbee"
            target="_blank"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            Star on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
