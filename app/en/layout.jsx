import SiteLayout from "../SiteLayout";

export const metadata = {
  title: "Maftech | Security Camera Systems and Installation",
  description: "Maftech installs security cameras for homes and businesses. Get a quote for an on-site survey, installation, remote viewing and technical support.",
  icons: { icon: "/assets/maftech-icon.svg" },
};

export const viewport = { themeColor: "#fff3e4" };

export default function EnglishLayout({ children }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
