import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#f8fafc",
};

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  alternates: {
    canonical: "/",
  },
  title: "ARVYON — Technology • Innovation • Ventures",
  description:
    "ARVYON helps students, institutions, and early teams learn, prototype, and build useful technology.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "ARVYON - Learn, build, and move ideas forward",
    description:
      "Learn • Develop • Innovate • Transform. Explore ARVYON Tech, Digital, Academy, Innovate, Ventures, and Community.",
    images: ["/card.jpeg"],
    description:
      "ARVYON helps students, institutions, and early teams learn, prototype, and build useful technology.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARVYON - Learn, build, and move ideas forward",
    description:
      "Workshops, prototypes, software, and practical support for people building their next thing.",
    images: ["/card.jpeg"],
  },
  // Keep the browser title aligned with the final positioning statement.
  title: "ARVYON — Learn, build, and move ideas forward",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
