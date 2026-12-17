import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono, Manrope } from "next/font/google";
import { person, site } from "@/lib/content";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/ui/Preloader";
import { SkipLink } from "@/components/ui/SkipLink";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { YandexMetrika } from "./_components/YandexMetrika";
import { MailRuPixel } from "./_components/MailRuPixel";
import "./globals.css";

// Gates the preloader behind JS and skips it on repeat visits in the session.
const bootScript = `document.documentElement.classList.add('js');try{if(sessionStorage.getItem('preloader-shown'))document.documentElement.classList.add('skip-preloader')}catch(e){}try{var l=localStorage.getItem('vizit-locale');if(l==='en'||l==='ru')document.documentElement.lang=l}catch(e){}`;

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

/** Cyrillic fallback. Bricolage Grotesque and Instrument Sans have no Cyrillic. */
const manrope = Manrope({
  variable: "--font-cyrillic",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  keywords: [
    "Nikita Kapylov",
    "Никита Капылов",
    "Full-stack Developer",
    "TypeScript",
    "Node.js",
    "Express",
    "React",
    "Next.js",
    "Vue",
    "Nuxt",
    "PostgreSQL",
    "MongoDB",
    "SmartPlayer",
    "Taganrog",
    "keykap.space",
  ],
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: site.title,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0F0E0C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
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
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} ${manrope.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <LocaleProvider>
          <SkipLink />
          <Preloader />
          <SmoothScroll />
          {children}
          <CustomCursor />
          <GrainOverlay />
          <ScrollProgress />
          <YandexMetrika />
          <MailRuPixel />
        </LocaleProvider>
      </body>
    </html>
  );
}
