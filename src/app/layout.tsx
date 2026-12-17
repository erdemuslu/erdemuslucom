import type { Metadata } from "next";
import { Azeret_Mono, Bricolage_Grotesque, Literata } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { LanguageProvider } from "@/components/language-provider";
import { ScrollObserver } from "@/components/scroll-observer";
import { SiteNav } from "@/components/site-nav";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  style: ["normal", "italic"],
  display: "swap",
});

const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-azeret",
  display: "swap",
});

const title =
  "Erdem Uslu — Frontend Lead & AI-native engineering workflows";
const description =
  "Frontend Lead at HubX building scalable products and AI-native delivery flows — with a deep-indigo voxel diorama of a night atelier, campfire, easel and a seated maker sketching.";

export const metadata: Metadata = {
  metadataBase: new URL("https://erdemuslu.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://erdemuslu.com",
    siteName: "Erdem Uslu",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${bricolage.variable} ${literata.variable} ${azeretMono.variable} antialiased`}
      >
        <a href="#main" className="skip-link">
          İçeriğe geç
        </a>
        <LanguageProvider>
          <ScrollObserver />
          <SiteNav />
          {children}
        </LanguageProvider>
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
