import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormBee — Open Source Form Backend",
  description: "Self-host your form submissions. Free, open source alternative to Formspree.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        <nav className="border-b bg-white">
          <div className="container flex items-center justify-between py-3">
            <a href="/" className="font-bold text-lg">FormBee</a>
            <a href="/dashboard" className="text-sm text-gray-600">Dashboard</a>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-white py-6 text-center text-sm text-gray-500">
          <p>FormBee — Open Source · MIT</p>
        </footer>
      </body>
    </html>
  );
}
