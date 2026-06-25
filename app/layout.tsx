import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Rendering Demo",
  description: "CSR, SSR, SSG, ISR examples",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/csr", label: "CSR" },
  { href: "/ssr", label: "SSR" },
  { href: "/ssg", label: "SSG" },
  { href: "/isr", label: "ISR" },
  { href: "/todos/1", label: "Todo" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ display: "flex", flexDirection: "column", minHeight: "100vh", margin: 0 }}
      >
        <header
          style={{
            background: "#111",
            color: "#fff",
            padding: "1rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link href="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold", fontSize: "1.1rem" }}>
            Next.js Demo
          </Link>
          <nav style={{ display: "flex", gap: "1.5rem" }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ color: "#ccc", textDecoration: "none", fontSize: "0.95rem" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </header>

        <main style={{ flex: 1 }}>{children}</main>

        <footer
          style={{
            background: "#111",
            color: "#888",
            textAlign: "center",
            padding: "1rem",
            fontSize: "0.85rem",
          }}
        >
          © {new Date().getFullYear()} Next.js Rendering Demo
        </footer>
      </body>
    </html>
  );
}
