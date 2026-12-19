import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MUNDO AI TOOLBOX — Ideas que sí pasan a la acción",
  description: "Prompts, ideas para redes, herramientas para estudiantes, emprendedores y guías de IA. Tu caja de herramientas creativa, gratis y sin registro.",
  keywords: ["prompts", "ChatGPT", "inteligencia artificial", "TikTok", "Instagram", "estudiantes", "emprendedores", "diseño"],
  openGraph: {
    title: "MUNDO AI TOOLBOX",
    description: "Menos pantalla en blanco. Más ideas que pasan a la acción.",
    locale: "es_ES",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f7f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
