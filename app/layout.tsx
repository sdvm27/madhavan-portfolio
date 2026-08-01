import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const themeInitScript = `(function(){try{var k="portfolio-theme",t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://madhavanshah.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Madhavan Shah | Software Engineer",
    template: "%s | Madhavan Shah",
  },
  description:
    "Portfolio of Madhavan Shah. Master of Science in Business Informatics at the University of Mannheim. Former Boeing India engineer; full-stack, RAG, and test automation.",
  openGraph: {
    title: "Madhavan Shah | Software Engineer",
    description:
      "Master of Science in Business Informatics student; experience in aviation training software and NLP at Boeing India.",
    type: "website",
    locale: "en_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Madhavan Shah | Software Engineer",
    description:
      "Master of Science in Business Informatics at the University of Mannheim.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
