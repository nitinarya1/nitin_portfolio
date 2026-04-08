import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nitin Arya | Full-Stack Developer & Builder",
  description:
    "Portfolio of Nitin Arya — Full-Stack Developer, Open Source Contributor & Startup Builder from MNNIT Allahabad. Building impactful products with Next.js, Node.js & MongoDB.",
  keywords: [
    "Nitin Arya",
    "Full Stack Developer",
    "MNNIT",
    "React",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    title: "Nitin Arya | Full-Stack Developer & Builder",
    description:
      "Portfolio of Nitin Arya — Full-Stack Developer, Startup Builder from MNNIT Allahabad.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a0f] text-[#f0f0f5] antialiased">{children}</body>
    </html>
  );
}
