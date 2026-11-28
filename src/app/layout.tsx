import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "~/motion/MotionProvider";
import { SCRIPT_LOADER } from "~/motion/entrada";
import { Encabezado } from "~/sitio/Encabezado";
import { Pie } from "~/sitio/Pie";
import { WhatsApp } from "~/sitio/WhatsApp";
import { Loader } from "~/sitio/Loader";
import { URL_SITIO } from "~/sitio/seo";
import { TransicionPersonajes } from "~/personajes/Transicion";

// Inter, la de la App, en su versión variable: un solo archivo trae todos los pesos (400 a 900)
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  openGraph: { type: "website", locale: "es_CO", siteName: "Poku Poku" },
  twitter: { card: "summary_large_image" },
  title: { default: "Poku Poku · Tu vida en orden, poco a poco", template: "%s · Poku Poku" },
  description:
    "Tu plata, tus hábitos, tus proyectos y tus metas en una sola App, con seis personajes que celebran contigo. Hecha para Colombia.",
};

export const viewport: Viewport = {
  // Verde marca: el hero es verde
  themeColor: "#5ce65c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // El sitio va en tema claro, como la App por defecto. data-loader lo pone el script antes de pintar.
    <html lang="es-CO" data-theme="light" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_LOADER }} />
        {/* Sin JavaScript no hay loader: el contenido se ve directo */}
        <noscript>
          <style>{".loader{display:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <MotionProvider>
          <TransicionPersonajes>
            <Loader />
            <Encabezado />
            <div id="contenido">{children}</div>
            <Pie />
            <WhatsApp />
          </TransicionPersonajes>
        </MotionProvider>
      </body>
    </html>
  );
}
