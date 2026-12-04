import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ParticleField from "@/components/ParticleField";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ReadingProgress from "@/components/ReadingProgress";
import MusicPlayer from "@/components/MusicPlayer";
import { site } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-manrope",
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
  themeColor: "#050b19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col cursor-native-off">
        <ThemeProvider>
          <ParticleField />
          <CustomCursor />
          <ReadingProgress />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
