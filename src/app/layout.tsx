import type { Metadata } from "next";
import { SoftwareAppJsonLd } from "@/components/jsonld";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormBee — Free Open Source Form Backend | Formspree Alternative",
  description:
    "Self-hosted, open-source form backend. Deploy on Vercel in 2 minutes. Free alternative to Formspree, Formbold, and Web3Forms. Own your data, no vendor lock-in.",
  keywords: [
    "form backend",
    "open source form backend",
    "formspree alternative",
    "free form API",
    "self-hosted forms",
    "form submission backend",
    "nextjs form handler",
    "form endpoint",
  ],
  openGraph: {
    title: "FormBee — Open Source Form Backend",
    description:
      "Self-host your form submissions. Free, open source, deploy in 2 minutes.",
    url: "https://formbee-tau.vercel.app",
    siteName: "FormBee",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FormBee — Open Source Form Backend",
    description:
      "Self-host your form submissions. Free, open source, deploy in 2 minutes.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        <SoftwareAppJsonLd />
        <nav className="border-b bg-white">
          <div className="container flex items-center justify-between py-3">
            <div className="flex items-center gap-6">
              <a href="/" className="font-bold text-lg">FormBee</a>
              <a href="/blog" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">Blog</a>
            </div>
            <a href="/dashboard" className="text-sm text-gray-600 hover:text-gray-800 transition-colors">Dashboard</a>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-white py-6">
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500">
            <p>FormBee — Open Source · MIT</p>
            <div className="flex items-center gap-4">
              <a href="/blog" className="hover:text-gray-700 transition-colors">Blog</a>
              <a href="https://github.com/thewoldaa/formbee" target="_blank" className="hover:text-gray-700 transition-colors">GitHub</a>
              <a href="/dashboard" className="hover:text-gray-700 transition-colors">Dashboard</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
