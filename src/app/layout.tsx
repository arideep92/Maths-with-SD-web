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
  metadataBase: new URL("https://maths-with-sd.pages.dev"),
  title: "Maths with SD | Concept-Focused Mathematics Coaching",
  description:
    "Concept-focused mathematics coaching by Soumen Das (B.Tech in Computer Science and Engineering, Jadavpur University) for ICSE, ISC, CBSE, WBBSE, WBCHSE, WBJEE & JEE in Bidhannagar, Kolkata.",
  keywords: [
    "Maths with SD",
    "Soumen Das Mathematics",
    "Soumen Sir Math Coaching Center",
    "ICSE Mathematics Kolkata",
    "ISC Mathematics Bidhannagar",
    "CBSE Mathematics Salt Lake",
    "WBBSE Mathematics",
    "WBJEE Mathematics",
    "JEE Mathematics",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Maths with SD | Mathematics, Made Clear.",
    description:
      "Concept-focused mathematics coaching by Soumen Das (Jadavpur University) in Sector 2, Bidhannagar, Kolkata.",
    url: "https://maths-with-sd.pages.dev",
    siteName: "Maths with SD",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maths with SD | Mathematics, Made Clear.",
    description:
      "Concept-focused mathematics coaching for school boards and competitive examinations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080808" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAF8" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('maths-with-sd-theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.classList.add('light');}else{r.classList.remove('light');r.classList.add('dark');}}catch(e){}})();`;

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Maths with SD",
  alternateName: "Soumen Sir's Math Coaching Center",
  url: "https://maths-with-sd.pages.dev",
  description:
    "Concept-focused mathematics coaching for ICSE, ISC, CBSE, WBBSE, WBCHSE, WBJEE, and JEE by Soumen Das.",
  founder: {
    "@type": "Person",
    name: "Soumen Das",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Jadavpur University",
    },
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "SA-14, Canal Side Rd, AG Block, Sector 2",
    addressLocality: "Bidhannagar, Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700091",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 22.5993324,
    longitude: 88.4253361,
  },
  sameAs: ["https://maps.app.goo.gl/NDDujnMbtyKHC6A48"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "126",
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
      suppressHydrationWarning
      className={`dark ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAFAF8] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#FAFAF8] dark:bg-[#080808] dark:text-[#F5F5F5] dark:selection:bg-[#F5F5F5] dark:selection:text-[#080808]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#FAFAF8] dark:focus:bg-[#F5F5F5] dark:focus:text-[#080808]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
