import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nexus — Your Everyday Learning & Productivity Companion",
  description:
    "A beautiful companion that combines conversation, studying, coding, productivity and document understanding inside one premium experience.",
  keywords: [
    "productivity",
    "learning",
    "companion",
    "study",
    "code",
    "notes",
    "calendar",
    "documents",
  ],
  authors: [{ name: "Nexus Team" }],
  openGraph: {
    title: "Nexus — Your Everyday Learning & Productivity Companion",
    description:
      "Conversation, studying, coding, productivity and document understanding — all in one beautiful experience.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-text">
        {children}
      </body>
    </html>
  );
}
