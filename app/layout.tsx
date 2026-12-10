import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Akasha Yoga Academy | Online Yoga Teacher Training",
  description:
    "Yoga Alliance certified online yoga teacher trainings rooted in classical Hatha Yoga, Pranayama, Meditation and Yin. Learn at your own pace from home.",
  icons: { icon: "/images/icon.png" },
  openGraph: {
    title: "Akasha Yoga Academy | Online Yoga Teacher Training",
    description:
      "Yoga Alliance certified online yoga teacher trainings. Learn at your own pace from home.",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
