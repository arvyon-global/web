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
  title: "ARVYON — Technology • Innovation • Ventures",
  description:
    "Build Beyond Boundaries. ARVYON connects learners, developers, institutions, and founders across IoT, AI, Robotics, Full-Stack Development, and Startup Incubation.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "ARVYON — Build Beyond Boundaries",
    description:
      "Learn • Develop • Innovate • Transform. Explore ARVYON Tech, Digital, Academy, Innovate, Ventures, and Community.",
    images: ["/card.jpeg"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}