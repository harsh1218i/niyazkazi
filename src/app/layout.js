import { IBM_Plex_Mono, IBM_Plex_Serif, Inter } from "next/font/google";
import "./globals.scss";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
  display: "swap",
});

const title = "KMR Associates | Arbitration, Valuation, Cost Accounting & Financial Consulting";
const description =
  "KMR Associates offers commercial arbitration, business and asset valuation, cost accounting, audit and compliance support, and strategic financial consulting.";

export const metadata = {
  metadataBase: new URL("https://niyazkazi.vercel.app"),
  title,
  description,
  applicationName: "KMR Associates",
  keywords: [
    "KMR Associates",
    "commercial arbitration",
    "valuation services",
    "startup valuation",
    "cost accounting",
    "audit",
    "NCLT",
    "NCLAT",
    "CESTAT",
    "customs",
    "financial consulting",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "KMR Associates",
    title,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#5a1ce2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plexSerif.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
