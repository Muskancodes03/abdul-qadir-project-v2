import type { Metadata } from "next";
import { Playfair_Display, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Abdul Qadir — Senior Architectural CAD Draftsman (AutoCAD)",
  description:
    "Abdul Qadir — Senior Architectural CAD Draftsman specializing in AutoCAD & Revit, healthcare, hospitality and institutional projects across Saudi Arabia and India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${poppins.variable} ${jetbrainsMono.variable} font-body bg-navy-900`}
      >
        <div className="blueprint-bg" />
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
