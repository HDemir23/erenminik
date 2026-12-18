import SiteLayout from "../SiteLayout";

export const metadata = {
  title: "Maftech | Güvenlik Kamera Sistemleri ve Kurulum",
  description: "Ev ve iş yerleri için güvenlik kamerası kurulumu, yerinde keşif, uzaktan izleme ve teknik destek. Maftech ile projeniz için teklif alın.",
  icons: { icon: "/assets/maftech-icon.svg" },
};

export const viewport = { themeColor: "#fff3e4" };

export default function TurkishLayout({ children }) {
  return <SiteLayout lang="tr">{children}</SiteLayout>;
}
