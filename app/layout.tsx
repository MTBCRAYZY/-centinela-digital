import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Centinela Digital · Un espacio para ser escuchado",
  description:
    "Información, reportes confidenciales y orientación frente a situaciones de violencia.",
  robots: { index: false, follow: false },
  icons: {
    icon: "/brand/centinela-digital.jpg",
    apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
  },
  appleWebApp: { capable: true, title: "Centinela" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
