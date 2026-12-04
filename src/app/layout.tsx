import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MusicPlayer from "@/components/MusicPlayer";
import ThemeProvider from "@/components/ThemeProvider";
import ScrollProgress from "@/components/ScrollProgress";
import { site } from "@/lib/site";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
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
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("jp-theme")==="light"){document.documentElement.classList.add("theme-light");document.documentElement.style.colorScheme="light"}}catch(e){}',
          }}
        />
        <ThemeProvider>
          <ScrollProgress />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
