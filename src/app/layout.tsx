import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Miraculous: Kwami Resonance — Which Kwami Are You?",
  description:
    "Open the 3D Chinese Miracle Box in a Parisian Guardian Sanctuary. Discover your canon Kwami across all 21 Miraculous Kwamis with an 8-axis Soul Resonance Radar, Unification lore, and Cosmic Fusion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${jakarta.variable} dark`}>
      <body className="min-h-screen bg-[#090510] font-sans text-amber-50 antialiased">
        {children}
      </body>
    </html>
  );
}
