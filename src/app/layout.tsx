import type { Metadata } from "next";
import { Bangers, Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const comic = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-comic" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const caps = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-caps" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Nitin Arya — Full-Stack & Automation Engineer",
  description:
    "Nitin Arya, NIT Allahabad CSE graduate and Onboarding Intern at Pazcare. Builds insurer-portal robots, ML CAPTCHA solvers and full-stack products with Python, TypeScript, React and Next.js.",
  keywords: [
    "Nitin Arya",
    "Full Stack Developer",
    "Automation Engineer",
    "RPA",
    "Playwright",
    "Next.js",
    "Python",
    "NIT Allahabad",
    "MNNIT",
  ],
  openGraph: {
    title: "Nitin Arya — Full-Stack & Automation Engineer",
    description: "Robots, ML and full-stack products that turn manual work into software.",
    type: "website",
  },
};

// Applies the saved theme before first paint so there is no flash.
const themeScript = `
try {
  var t = localStorage.getItem('na-theme');
  var i = localStorage.getItem('na-ink');
  if (t !== 'day' && t !== 'night') t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
  if (['classic', 'miles', 'gwen', 'venom'].indexOf(i) < 0) i = 'classic';
  document.documentElement.dataset.theme = t;
  document.documentElement.dataset.ink = i;
} catch (e) {}
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="day"
      data-ink="classic"
      suppressHydrationWarning
      className={`${comic.variable} ${body.variable} ${caps.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
