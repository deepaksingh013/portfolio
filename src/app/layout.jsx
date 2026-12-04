import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile } from "@/data/portfolio";
import Loader from "@/components/layout/Loader";
import Cursor from "@/components/layout/Cursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactDock from "@/components/layout/ContactDock";
import { BackToTop, MotionProvider, ScrollProgress, Spotlight, Toaster } from "@/components/layout/Extras";
import "./globals.css";

const body = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline + " " + profile.bio,
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#06080D" },
    { media: "(prefers-color-scheme: dark)", color: "#06080D" },
  ],
};

// Runs before paint: applies the saved theme (dark by default) + motion preference and skips the intro loader on repeat visits.
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');if(!t){t='dark'}d.setAttribute('data-theme',t);var m=localStorage.getItem('motion');if(!m){m=matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full'}d.setAttribute('data-motion',m);if(sessionStorage.getItem('intro-seen'))d.setAttribute('data-intro','skip')}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${body.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <MotionProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Loader />
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <ContactDock />
          <BackToTop />
          <Toaster />
          <Cursor />
          <Spotlight />
        </MotionProvider>
      </body>
    </html>
  );
}
