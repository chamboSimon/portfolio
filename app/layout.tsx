import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Simon Chambo | Full-Stack & iOS Developer",
  description:
    "Computer Science student (B.S.) with a Minor in Cybersecurity. Full-stack and iOS developer building practical products.",
  keywords: [
    "Simon Chambo",
    "Full-Stack Developer",
    "iOS Developer",
    "Software Engineer",
    "Computer Science",
    "Web Development",
    "React",
    "Next.js",
    "Swift",
  ],
  authors: [{ name: "Simon Chambo" }],
  creator: "Simon Chambo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://simonchambo.dev",
    title: "Simon Chambo | Full-Stack & iOS Developer",
    description:
      "Computer Science student (B.S.) with a Minor in Cybersecurity. Full-stack and iOS developer building practical products.",
    siteName: "Simon Chambo Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simon Chambo | Full-Stack & iOS Developer",
    description:
      "Computer Science student (B.S.) with a Minor in Cybersecurity. Full-stack and iOS developer building practical products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
