export const metadata = {
  title: "ERN Data | Kurumsal BT Altyapısı ve Teknik Destek",
  description:
    "Ankara merkezli ERN Data: sistem ve ağ mimarisi, firewall kurulumu ve yönetimi, kurumsal IT donanımı tedariği ve 7/24 teknik destek.",
  icons: { icon: "/ern-data-mark.svg" },
};
export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <link rel="stylesheet" href="/site.css" />
      </head>
      <body className="home wp-singular page-template-default page page-id-156 wp-theme-themify-ultra skin-default sidebar-none full_width tb_animation_on ready-view header-top-bar fixed-header-enabled transparent-header footer-left-col search-off footer-menu-navigation-off sidemenu-active">
        {children}
      </body>
    </html>
  );
}
