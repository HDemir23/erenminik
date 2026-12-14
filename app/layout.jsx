import { preload } from "react-dom";
import "./globals.css";

export const metadata = {
  title: "ERN Data | Güvenlik Kamera Sistemleri ve Kurulum",
  description: "Ev ve iş yerleri için güvenlik kamerası kurulumu, yerinde keşif, uzaktan izleme ve teknik destek. ERN Data ile projeniz için teklif alın.",
  icons: { icon: "/assets/logo.svg" },
};

export const viewport = { themeColor: "#fff3e4" };

export default function RootLayout({ children }) {
  preload("/assets/fonts/manrope-latin-wght-normal.woff2", { as: "font", type: "font/woff2" });

  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <body id="ana-sayfa">{children}</body>
    </html>
  );
}
