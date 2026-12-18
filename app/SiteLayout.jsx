import { preload } from "react-dom";
import "./globals.css";

export default function SiteLayout({ children, lang }) {
  preload("/assets/fonts/space-grotesk-latin-wght-normal.woff2", { as: "font", type: "font/woff2" });
  preload("/assets/fonts/manrope-latin-wght-normal.woff2", { as: "font", type: "font/woff2" });

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body id="ana-sayfa">{children}</body>
    </html>
  );
}
