import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const BASE_URL = "https://upbbuilders.vercel.app";

export const metadata: Metadata = {
  title: "AWS Student Builder Group — UPB La Paz",
  description:
    "La comunidad de builders estudiantiles de la Universidad Privada Boliviana, La Paz. Construimos, aprendemos y aportamos a la red AWS Student Builder Group Bolivia.",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    title: "AWS Student Builder Group — UPB La Paz",
    description:
      "Construyendo el futuro tech de La Paz, conectados con AWS Student Builder Group Bolivia.",
    url: BASE_URL,
    siteName: "AWS UPB Builders",
    locale: "es_BO",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AWS Student Builder Group — UPB La Paz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AWS Student Builder Group — UPB La Paz",
    description: "Construyendo el futuro tech de La Paz.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
