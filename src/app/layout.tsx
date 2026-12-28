import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import Analytics from "@/components/Analytics";
import ScrollReveal from "@/components/ScrollReveal";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Skill Nova Labs — Full-Stack Development, AI & Design",
  description:
    "Skill Nova Labs is a two-person digital studio led by Shasmeen Zahra and Ahad, delivering full-stack web development, AI-powered systems, and brand design from concept through delivery.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Skill Nova Labs — Full-Stack Development, AI & Design",
    description: "Websites, AI systems, design, and video for brands ready to grow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable}`}
    >
      <body className="bg-deep text-ink font-body antialiased overflow-x-hidden">
        <Header />
        <Analytics />
        <ScrollReveal />
        <main className="relative z-10">{children}</main>
        <FloatingWidgets />
        <Footer />
      </body>
    </html>
  );
}
