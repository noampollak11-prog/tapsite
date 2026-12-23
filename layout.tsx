import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";

// Heebo supports both Hebrew and Latin characters.
const heebo = Heebo({
  subsets: ["latin", "hebrew"],
  variable: "--font-heebo",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} — אתרים בהתאמה אישית שממירים`,
  description:
    "דפי נחיתה, אתרי עסקים וחנויות מקוונת עם הזמנות. משלוח מהיר, מותאם למובייל, מוכן ל-SEO, עם תמיכה שוטפת.",
  openGraph: {
    title: `${siteConfig.brand.name} — אתרים בהתאמה אישית שממירים`,
    description: siteConfig.brand.tagline,
    type: "website",
    locale: "he_IL",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08060f" },
  ],
};

// Runs before paint to apply the saved theme (defaults to dark) and avoid a flash.
const themeScript = `
(function(){try{var t=localStorage.getItem('theme');
if(t==='light'){document.documentElement.classList.remove('dark');}
else{document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl" className={`dark ${heebo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden antialiased">{children}</body>
    </html>
  );
}
