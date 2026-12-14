import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/header";
import { ProgressSync } from "@/components/progress-sync";
import { accountsAvailable } from "@/lib/auth";
import "./globals.css";
import "./learning.css";

export const metadata: Metadata = {
  title: {default: "AlgoAscend — Learn to think in algorithms", template: "%s | AlgoAscend"},
  description: "Build algorithmic intuition with interactive traces, structured lessons, and coding practice in C, Python, and Java.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {accountsAvailable() && <ProgressSync/>}
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
