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
      <body className="h-dvh flex flex-col overflow-hidden">
        <Header />
        <Carousel />
        <main className="flex-1 overflow-y-auto bg-white">
          {children}
          <Footer className="lg:hidden" />
        </main>
        <Footer className="hidden lg:block" />
      </body>
    </html>
  );
}
