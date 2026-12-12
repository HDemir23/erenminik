# ERN Data

Mevcut tasarımı koruyan tek sayfalık Next.js + React uygulaması.

```sh
npm install
npm run dev
```

http://localhost:3000 adresini açın. Üretim için `npm run build` ve `npm start`. Node.js 20.9 veya üzeri gerekir.

- `orenda-clone/app/page.jsx`: sayfa içeriği
- `orenda-clone/app/Header.jsx`: mobil menü ve navigasyon
- `orenda-clone/app/WhyErnData.jsx`: şirketin temel değerleri
- `orenda-clone/public/site.css`: mevcut tasarımın korunmuş stilleri
- `orenda-clone/public/`: yerel görseller ve fontlar

Servisler, çözümler, hakkımızda ve iletişim aynı sayfadaki bölümlere gider. İletişim butonları e-posta uygulamasını açar; form sunucusu eklenmemiştir. İçerik Türkçedir; iletişim adresi `info@erndata.com`. Geçici tipografik ERN Data logosu kullanılır.

`orenda-clone/dist/` eski tasarım referansı olarak tutulur; Next.js bu klasörü kullanmaz. Vercel ayarları hem depo kökü hem `orenda-clone` proje kökü için güncellenmiştir.
