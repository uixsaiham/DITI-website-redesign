import type { Metadata, Viewport } from "next";
import { Inter, Sora, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["400", "500", "600", "700", "800"], display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"], display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: "DITI – Dhaka Institute of Technology & Innovation | UK Degree Pathways in Dhaka",
  description:
    "Study Year 1 and Year 2 of a technology degree pathway in Dhaka for £3,000 a year, then complete a final-year UK university top-up in the UK or Bangladesh.",
  openGraph: {
    title: "DITI – Dhaka Institute of Technology & Innovation",
    description: "Affordable, technology-focused 2+1 UK degree pathways in Dhaka. Learn • Innovate • Transform.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B1517",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sora.variable} ${jetbrains.variable} ${newsreader.variable}`}>
      {/* "no-js" keeps content visible without JavaScript; the inline script removes it before first paint. */}
      <body className="no-js" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: "document.body.classList.remove('no-js')" }} />
        {children}
      </body>
    </html>
  );
}
