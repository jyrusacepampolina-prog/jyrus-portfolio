import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";
import ThemeProvider from "@/components/ThemeProvider";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import GrainOverlay from "@/components/GrainOverlay";
import FilmGrade from "@/components/FilmGrade";
import VintageFilm from "@/components/VintageFilm";
import ClickRipples from "@/components/ClickRipples";
import ScrollAtmosphere from "@/components/ScrollAtmosphere";
import SmoothScroll from "@/components/SmoothScroll";
import BackToTop from "@/components/BackToTop";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: `%s — ${site.fullName}`,
  },
  description: `${site.tagline}. ${site.filipinoTagline} ${site.subject}, ${site.gradeSection}, ${site.school}, S.Y. ${site.schoolYear}.`,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: site.title,
    description: site.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1b1512",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("jp-theme")!=="light"){document.documentElement.classList.add("theme-dark");document.documentElement.style.colorScheme="dark"}}catch(e){document.documentElement.classList.add("theme-dark")}',
          }}
        />
        <ThemeProvider>
          <ScrollProgress />
          <SmoothScroll />
          <BackToTop />
          <CursorGlow />
          <GrainOverlay />
          <FilmGrade />
          <VintageFilm />
          <ClickRipples />
          <ScrollAtmosphere />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
