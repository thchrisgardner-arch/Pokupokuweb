import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "~/motion/MotionProvider";

// Inter, la de la app, más los pesos altos (800–900) para los titulares gigantes del sitio
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["300", "400", "500", "700", "800", "900"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "Poku Poku · Tu vida en orden, poco a poco", template: "%s · Poku Poku" },
  description:
    "Tu plata, tus hábitos, tus proyectos y tus metas en una sola app, con seis personajes que celebran contigo. Hecha para Colombia.",
};

export const viewport: Viewport = {
  themeColor: "#f4f4f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // El sitio va en tema claro, como la app por defecto
    <html lang="es-CO" data-theme="light" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
