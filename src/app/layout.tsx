import type { Metadata } from "next";
import { Source_Sans_3, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "KarmaOps — Own software built for your operations",
  description:
    "AI automations, reporting, analytics, and custom software that connects your fuel ops stack. Stop renting generic SaaS — own tools shaped to your process.",
  metadataBase: new URL("https://karmaops.co"),
  openGraph: {
    title: "KarmaOps — Own software built for your operations",
    description:
      "Field-first engineering for fuel distributors and marketers. Connect ERP, tank monitoring, telematics, dispatch, and more into one custom stack.",
    url: "https://karmaops.co",
    siteName: "KarmaOps",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
