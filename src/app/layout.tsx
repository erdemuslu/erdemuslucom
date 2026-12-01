import type { Metadata } from "next";
import { Inter, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/components/language-provider";
import { ScrollObserver } from "@/components/scroll-observer";
import { SiteNav } from "@/components/site-nav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://erdemuslu.com"),
  title: "Erdem Uslu — Frontend Lead & AI-Native Workflows",
  description:
    "Frontend Lead at HubX building scalable web products and AI-native engineering workflows.",
  openGraph: {
    title: "Erdem Uslu — Frontend Lead & AI-Native Workflows",
    description:
      "Frontend Lead at HubX building scalable web products and AI-native engineering workflows.",
    url: "https://erdemuslu.com",
    siteName: "Erdem Uslu",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Erdem Uslu — Frontend Lead & AI-Native Workflows",
    description:
      "Frontend Lead at HubX building scalable web products and AI-native engineering workflows.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const themeScript = `
  (function() {
    try {
      var theme = localStorage.getItem('theme');
      if (theme === 'dark' || theme === 'light') {
        document.documentElement.setAttribute('data-theme', theme);
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch(e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} font-sans antialiased bg-bg text-text min-h-screen`}
      >
        <LanguageProvider>
          <ScrollObserver />
          <SiteNav />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
