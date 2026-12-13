import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Lucas Taborda – Software developer",
  description: "Portfolio: experience, projects, blog and courses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${display.variable} ${body.variable} bg-background font-[family-name:var(--font-body)] text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
