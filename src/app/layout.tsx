import type { Metadata } from "next";
import { IBM_Plex_Sans, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "KarmaOps — Custom software & AI for fuel distributors",
  description:
    "Reporting, AI automations, and custom software that connect your fuel stack to your process. Built for distributors who arrive ready to see what they get.",
  metadataBase: new URL("https://karmaops.co"),
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "KarmaOps — Custom software & AI for fuel distributors",
    description:
      "See exactly what you get: reporting, multi-department AI automations, connected systems, and software you own — built for fuel distribution.",
    url: "https://karmaops.co",
    siteName: "KarmaOps",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${ibmPlex.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
