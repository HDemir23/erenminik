import Home from "../Home";

const tr = {
  skip: "İçeriğe geç",
  backToTop: "Başa dön",
  footer: {
    company: "Güvenlik Sistemleri",
    description: "Ev ve iş yerleri için güvenlik kamerası kurulumu ve teknik destek.",
    links: "Hızlı bağlantılar",
    contact: "İletişim",
  },
  nav: {
    home: "Ana Sayfa",
    services: "Hizmetlerimiz",
    about: "Hakkımızda",
    faq: "Sıkça Sorulanlar",
    contact: "İletişime Geç",
    tagline: "güvenlik sistemleri",
    menu: "Menü",
    main: "Ana menü",
    language: "Dil seçimi",
  },
  hero: {
    label: "Güvenlik Kamera Sistemleri",
    quote: "Teklif Al",
    previous: "Önceki çözüm",
    next: "Sonraki çözüm",
    slides: [
      {
        image: "dis-mekan",
        alt: "Dış cepheye monte edilmiş güvenlik kamerası",
        title: ["Her açıdan", "güvendesiniz"],
        description: "Eviniz ve iş yeriniz için kamera sistemleri kuruyor, kurulum sonrası teknik destek sağlıyoruz.",
      },
      {
        image: "kubbe",
        alt: "Tavana monte edilmiş kubbe tipi kamera",
        title: ["İş yeriniz", "göz önünde"],
        description: "Ofis, mağaza ve depolarınız için girişleri ve ortak alanları kapsayan kamera sistemleri kuruyoruz.",
      },
      {
        image: "ev",
        alt: "Beyaz bir rafta akıllı ev kamerası",
        title: ["Evde neler", "oluyor"],
        punctuation: "?",
        description: "İç mekân kameralarıyla evinizi telefonunuzdan canlı izleyin, dilediğiniz an kayıtlara ulaşın.",
      },
    ],
  },
  services: [
    { icon: "map-pin-line", title: "Yerinde Keşif", description: "Alanı inceliyor, kamera konumlarını belirliyoruz." },
    { icon: "security-camera", title: "Profesyonel Kurulum", description: "Kameraları kuruyor, bağlantıları test ediyoruz." },
    { icon: "devices", title: "Uzaktan İzleme", description: "Kameralarınızı telefonunuza bağlıyoruz." },
    { icon: "headset", title: "Teknik Destek", description: "Kurulum sonrası bakım ve arıza desteği sağlıyoruz." },
  ],
  about: {
    alt: "Dış mekân kamerasının yönünü ayarlayan teknisyen",
    title: ["Her mekân için", "farklı bir plan"],
    intro: "Maftech olarak evler, apartmanlar ve işletmeler için güvenlik kamera sistemleri kuruyoruz. İlk adımda alanı sizinle birlikte gezip nereleri görmek istediğinizi konuşuyoruz.",
    details: "Görüş açısını, ışık koşullarını ve ne kadar süre kayıt tutmak istediğinizi değerlendirerek ekipmanı seçiyoruz. Kurulumdan sonra canlı görüntüye ve kayıtlara nasıl ulaşacağınızı birlikte deniyoruz.",
    contact: "Bize ulaşın",
  },
  faq: {
    title: ["Sıkça sorulan", "sorular"],
    questions: [
      {
        question: "Kurulum fiyatı nasıl belirleniyor?",
        answer: "Kamera sayısı ve tipi, kablo uzunluğu, montaj koşulları ve kayıt kapasitesi maliyeti belirliyor. Keşif sonrası ekipman ve işçilik kalemlerini içeren bir teklif hazırlıyoruz.",
      },
      {
        question: "Kaç kameraya ihtiyacım var?",
        answer: "Bu sayı mekânın büyüklüğüne, yerleşimine ve görmek istediğiniz alanlara bağlı. Keşif sırasında kamera açılarını kontrol edip gerekli sayıyı sizinle netleştiriyoruz.",
      },
      {
        question: "İnternet olmadan kayıt yapılır mı?",
        answer: "Yerel kayıt cihazı olan sistemler internet bağlantısı olmadan da kayıt yapabilir. Mekân dışından görüntüye erişmek için internet bağlantısı gerekir.",
      },
      {
        question: "Kayıtlar kaç gün saklanır?",
        answer: "Disk kapasitesi, kamera sayısı, çözünürlük ve kayıt modu bu süreyi etkiler. İstediğiniz süreye göre depolama ihtiyacını hesaplıyoruz.",
      },
      {
        question: "Mevcut kamera sistemimi yenileyebilir miyim?",
        answer: "Önce kameralarınızı, kayıt cihazınızı ve kablo altyapınızı inceliyoruz. Yeni sistemle uyumlu parçaları koruyarak gerekli değişiklikleri öneriyoruz.",
      },
    ],
  },
  contact: {
    title: "Projenizi konuşalım",
    intro: "Keşif, kurulum ve teknik destek için bize yazın.",
    quote: "Teklif talebi",
  },
  form: {
    location: "Kurulum yeri",
    locations: ["Ev", "Apartman veya site", "Ofis veya mağaza", "Depo veya fabrika", "Diğer"],
    details: "Proje detayları (isteğe bağlı)",
    placeholder: "İlçe, kamera sayısı veya özel ihtiyaçlarınız",
    hint: "Talebiniz e-posta uygulamanızda açılır. Göndermeden önce düzenleyebilirsiniz.",
    submit: "E-posta Hazırla",
    subject: "Kamera sistemi teklif talebi",
    intro: "Merhaba,\n\nKamera sistemi için teklif almak istiyorum.",
  },
};

export default function TurkishPage() {
  return <Home lang="tr" copy={tr} />;
}
