import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EasyRateCheck — Mortgage made simple",
  description: "Compare mortgage options, explore rates, and connect with a broker. No fluff.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-white/10">
          <nav className="container h-16 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-tight">EasyRateCheck</Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/rates" className="hover:underline">Rates</Link>
              <Link href="/tools/payment" className="hover:underline">Payment Calculator</Link>
              <Link href="/contact" className="px-3 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="container py-10">{children}</main>
        <footer className="border-t border-white/10 mt-10">
          <div className="container py-8 text-xs text-slate-400">
            © {new Date().getFullYear()} EasyRateCheck. For educational purposes only. Not a commitment to lend.
          </div>
        </footer>
      </body>
    </html>
  );
}