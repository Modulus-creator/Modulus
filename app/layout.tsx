import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ExtensionErrorGuard } from "@/components/extension-error-guard";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modulus: Precision 3D Printing & Design Studio",
  description:
    "Engineered for those who demand more. Modulus is a precision 3D printing and design studio. From luxury automotive branding to functional engineering parts, we design and print objects that make an impression. Built layer by layer.",
  keywords: [
    "3D printing",
    "3D modelling",
    "CAD design",
    "functional parts",
    "carbon fiber printing",
    "Bambu Lab",
    "custom keychains",
    "precision engineering",
  ],
  openGraph: {
    title: "Modulus: Precision 3D Printing & Design Studio",
    description:
      "Design and printing engineered for those who demand more. Built layer by layer.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#141F38",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="bg-paper font-sans text-ink antialiased">
        <ExtensionErrorGuard />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
