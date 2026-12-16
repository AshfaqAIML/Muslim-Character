import type { Metadata } from "next";
import {
  Amiri,
  Geist,
  Geist_Mono,
  Noto_Nastaliq_Urdu,
  Source_Serif_4,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

/* Latin UI + code */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* Latin display/editorial serif (institutional headings) */
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

/* Urdu — Nastaliq, the script of long-form Urdu education */
const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  display: "swap",
});

/* Arabic — traditional naskh for Quran/Hadith/dua original texts */
const amiri = Amiri({
  variable: "--font-amiri",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
});

/**
 * Applied before first paint to avoid a flash of the wrong theme.
 * Preference order: saved choice → system preference. Default light.
 */
const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem("tmg-theme");
    var prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    var dark = saved ? saved === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {
    /* storage unavailable — light mode default already applied */
  }
})();
`;

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      // Theme class may differ before hydration (set by the inline script).
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} ${notoNastaliqUrdu.variable} ${amiri.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
