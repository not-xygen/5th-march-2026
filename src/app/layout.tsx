import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/custom-cursor";
import MusicPlayer from "@/components/music-player";
import Preloader from "@/components/preloader";
import BackgroundEffects from "@/components/background-effects";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "A Special Day | 5th March",
  description: "A premium, personalized birthday experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-title" content="05/03/25" />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased text-foreground bg-background transition-colors duration-500`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Preloader />
          <CustomCursor />
          <BackgroundEffects />
          {children}
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
