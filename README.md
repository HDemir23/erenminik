# Maftech Güvenlik Sistemleri

React ve Next.js App Router ile hazırlanan güvenlik kamerası sitesi. Ana sayfa (`/`) her zaman Türkçe açılır. İngilizce sürüme (`/en/`) üst menüdeki TR ve EN bağlantılarıyla geçilebilir. Node.js 20.9 veya üzeri ve npm gerekir.

## Geliştirme

```sh
npm ci
npm run dev
```

[Geliştirme sunucusunu açın](http://localhost:3000). Değişiklikler kaydedildiğinde sayfa güncellenir.

## Üretim ve önizleme

```sh
npm run build
npm start
```

[Üretim önizlemesi](http://localhost:4173) son derlemenin çıktısını sunar. Kaynakları değiştirdikten sonra yeniden derleyin. Statik sunucuda yalnızca `out/` klasörünün içeriğini yayımlayın. Yayında Node.js gerekmez.

Vercel'de proje kökü olarak depo kökünü, çerçeve olarak Next.js'i seçin. **Output Directory** ayarını otomatik bırakın. Vercel derleme bilgilerini `.next/` dizininden okur. `out/` dizinini yerel önizleme ve diğer statik sunucular için kullanın.

## İçeriği düzenleme

- Türkçe metinler `app/(tr)/page.jsx`, İngilizce metinler `app/en/page.jsx` dosyasındadır. Her dilin `layout.jsx` dosyasında sayfa başlığı, açıklaması ve dili yer alır.
- `app/Home.jsx` ortak bölümleri bir araya getirir. İletişim bölümü, teklif formu ve sayfa altındaki bağlantı aynı `email` değerini kullanır. Alt bilgi metinleri her dilin `page.jsx` dosyasındaki `footer` alanındadır.
- `app/Hero.jsx` galeri geçişlerini yönetir. Yeni kamera için iki dilde de `hero.slides` dizisine bir öğe ekleyin. `image` alanına yazdığınız adla `public/assets/images/` altına geniş WebP, mobil WebP (`-sm.webp`) ve yedek JPEG (`.jpg`) koyun.
- `app/Header.jsx` masaüstü ve mobil menüyü, `app/ui.jsx` marka ve simgeleri içerir.
- `app/QuoteForm.jsx` ziyaretçinin e-posta uygulamasında bir taslak açar. Gönderimi ziyaretçi tamamlar. Site herhangi bir form verisi kaydetmez.
- `app/globals.css` yerleşimi, renkleri ve hareketleri belirler. `app/ScrollReveals.jsx` ekrana giren bölümlerin animasyonlarını tetikler.

Yayından önce hizmet kapsamını ve iletişim adresini firmayla doğrulayın.

## Uyumluluk

Tarayıcı destekliyorsa kamera görseli kaydırmaya eşlik eder. Alt bölümlerin giriş efektinde IntersectionObserver kullanılır. Hareketi azalt tercihi açıkken efektler devre dışı kalır. Temel içerik ve bağlantılar bu özelliklerden bağımsızdır.

Kontrol için 320, 768 ve 1440 piksel genişliklerde menüyü, galeri düğmelerini, bölüm bağlantılarını, soru yanıtlarını ve teklif taslağını deneyin. JavaScript kapalıyken de bölümlere ve iletişim adresine erişilebildiğini kontrol edin.

## Görsel kaynakları

Başlıklarda Space Grotesk, metinlerde ve menülerde Manrope kullanılır. Yazı tipleri ve Phosphor simgeleri yerel olarak sunulur. Lisanslar `public/assets/fonts/SPACE-GROTESK-LICENSE`, `public/assets/fonts/LICENSE` ve `public/assets/PHOSPHOR-LICENSE` dosyalarında bulunur. Maftech logosu `app/ui.jsx` içinde SVG olarak çizilir. Sekme simgesi `public/assets/maftech-icon.svg` dosyasındadır.

`public/assets/images/` içindeki görseller yerleşik ImageGen ile üretildi. Ürünler ve teknisyen temsilidir.

<details>
<summary>Görsel üretim komutları</summary>

### dis-mekan

Generate a 2:1 wide panoramic premium commercial photograph. Edge-to-edge website hero background plate only for an architectural security camera company. A striking very large modern unbranded matte white cylindrical bullet-style outdoor security camera with a sleek minimal slightly protruding sun shield, a glossy black circular front face, a beautiful intricate large optical glass lens with subtle blue highlights, a few small embedded IR emitters and tiny green indicator, fixed on a white articulated short bracket on a light textured white concrete wall at the very right edge. Low angle, three quarter view, camera directed diagonally down and LEFT towards viewer. Precise industrial design photography. Composition critical: entire camera occupies right side from x=53% to x=91%, y=23% to y=73%; center of black lens around x=63%, y=55%, entire camera and mount visible. The far-right 16% is the wall, with crisp, long soft-edged diagonal shadows on its plaster texture. Left 52 percent must be empty softly luminous pale airy powder blue daylight sky with soft white cloud wisps, lightest on left, richer sky blue behind white camera. Along very bottom edge a subtle out of focus distant city skyline nearly lost in bright atmospheric haze, faint especially on left. Mostly sky. Sunlight from upper left, beautiful mid-morning shadows, airy natural blue tones, tack-sharp camera details and materiality. Luxury minimalist tech advertising. No people. No text or numbers, no branding, no UI, no wires, no watermarks, no graphic elements.

### kubbe

2:1 ultrawide panoramic architectural product photo, bright airy daylight, for a premium security camera installation website. A striking single modern unbranded white turret dome security camera with a spherical matte white body in a white cylindrical mounting collar, glossy black circular inset optical lens assembly aimed slightly left and down, subtle blue reflections, seen from below in beautiful closeup, mounted beneath the projecting white horizontal concrete eave of a stylish modern office building. The camera is on the right, entirely within x=56%-87% of frame, y=24%-73%, large and crisp, white sunlit architectural concrete overhang enters from upper right corner only. All of left 55 percent is empty very pale light blue sky negative space softly fading to white with hazy wisps. Along bottom right edge very soft-focus washed out glass modern office facade and white columns. Cool blue, powder blue and white, high key and luminous, elegant minimalist advertising campaign photograph, tactile realism, dramatic daylight and realistic shadows. No text, no graphics, no people, no UI, no logos, no watermarks.

### ev

2:1 panoramic commercial photograph. Photorealistic website hero background for a premium security company. Tight closeup of a single elegant minimalist white indoor smart home camera on a rounded white pedestal base on a white modern shelf on the RIGHT with a bright airy blurred apartment interior and a window behind. Front of camera is a glossy black round panel with one detailed optical lens pointing slightly left towards viewer and subtle blue highlights. Softly defocused green houseplant at far right edge, sunlight and beautiful shadows. Camera entirely within x=59%-85%, y=22%-75%, large with elegant tactile details. The whole left 55% must be completely empty negative space, a very bright soft out of focus pale icy powder blue wall illuminated with soft natural window light. Sophisticated luxury tech campaign aesthetic, minimalist bright cool blue and white palette. No text, no people, no logos, no graphics or UI, no watermarks.

### montaj

Photorealistic editorial photograph for a Turkish professional security camera installation company's about section. Landscape 3:2 composition. Close shot from slightly behind a dark haired male technician in his thirties in a clean navy blue work polo shirt, unbranded, visible from upper back on right of frame, head in three quarter rear view looking at a modern white outdoor bullet security camera mounted on a white stucco pillar at eye level to left of him. His hands gently position the body of the camera, natural plausible hands. Black lens facing to the left. Bright daytime outdoors on the terrace of a modern building, distant blurred urban skyline in pale blue daylight and hazy sky. Beautiful blue reflections. Believable candid commercial photography with cinematic shallow depth of field. Cool subtle grading, white and sky blue, natural skin tones. No text, no brand, no logos, no graphic overlays, no watermarks.

</details>
