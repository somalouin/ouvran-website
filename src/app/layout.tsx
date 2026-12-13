import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { Header } from "@/components/Header";
import { Carousel } from "@/components/Carousel";
import { Footer } from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Ouvran Golf",
  description: "Ouvran Golf. Driver headcover coming soon.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Ouvran Golf",
    description: "Ouvran Golf. Driver headcover coming soon.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
        <Header />
        <main className="flex-1 bg-white lg:overflow-y-auto">{children}</main>
        <Carousel />
        <Footer />
      </body>
    </html>
  );
}
