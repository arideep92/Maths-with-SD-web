import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maths with SD | Think. Explore. Solve.",
  description:
    "Concept-first mathematics education for ICSE, ISC, CBSE, WBBSE, WBCHSE, WBJEE & JEE. Don't memorize mathematics. Understand it.",
  keywords: [
    "Maths with SD",
    "ICSE Mathematics",
    "ISC Mathematics",
    "CBSE Mathematics",
    "WBBSE Mathematics",
    "WBJEE Mathematics",
    "JEE Mathematics",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('maths-with-sd-theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.classList.add('light');}else{r.classList.remove('light');r.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#FFFFFF] text-[#111111] antialiased selection:bg-[#111111] selection:text-[#FFFFFF] dark:bg-[#050505] dark:text-[#F5F5F5] dark:selection:bg-[#F5F5F5] dark:selection:text-[#050505]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white dark:focus:bg-[#F5F5F5] dark:focus:text-[#050505]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
