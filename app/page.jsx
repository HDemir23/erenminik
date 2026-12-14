import Header from "./Header";
import Hero from "./Hero";
import QuoteForm from "./QuoteForm";
import ScrollReveals from "./ScrollReveals";
import { Brand, Icon } from "./ui";

const email = "info@erndata.com";

const services = [
  {
    icon: "map-pin-line",
    title: "Yerinde Keşif",
    description: "Alanı inceliyor, kamera konumlarını belirliyoruz.",
  },
  {
    icon: "security-camera",
    title: "Profesyonel Kurulum",
    description: "Kameraları kuruyor, bağlantıları test ediyoruz.",
  },
  {
    icon: "devices",
    title: "Uzaktan İzleme",
    description: "Kameralarınızı telefonunuza bağlıyoruz.",
  },
  {
    icon: "headset",
    title: "Teknik Destek",
    description: "Kurulum sonrası bakım ve arıza desteği sağlıyoruz.",
  },
];

const questions = [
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
];

function Services() {
  return (
    <section className="wrap services" id="hizmetlerimiz" aria-label="Hizmetlerimiz">
      {services.map(({ icon, title, description }) => (
        <article key={icon} data-reveal>
          <Icon name={icon} />
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function About() {
  return (
    <section className="about" id="hakkimizda">
      <div className="wrap split">
        <picture data-reveal>
          <source srcSet="/assets/images/montaj.webp" type="image/webp" />
          <img loading="lazy" src="/assets/images/montaj.jpg" width="880" height="587" alt="Dış mekân kamerasının yönünü ayarlayan teknisyen" />
        </picture>
        <div data-reveal>
          <p className="label">Hakkımızda</p>
          <h2>Her mekân için<br />farklı bir plan<span>.</span></h2>
          <p>ERN Data olarak evler, apartmanlar ve işletmeler için güvenlik kamera sistemleri kuruyoruz. İlk adımda alanı sizinle birlikte gezip nereleri görmek istediğinizi konuşuyoruz.</p>
          <p>Görüş açısını, ışık koşullarını ve ne kadar süre kayıt tutmak istediğinizi değerlendirerek ekipmanı seçiyoruz. Kurulumdan sonra canlı görüntüye ve kayıtlara nasıl ulaşacağınızı birlikte deniyoruz.</p>
          <a className="more" href="#iletisim">Bize ulaşın <Icon name="arrow-up-right" /></a>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="wrap split faq" id="sss">
      <h2 data-reveal>Sıkça sorulan <br />sorular<span>.</span></h2>
      <div data-reveal>
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="iletisim">
      <div className="wrap split">
        <div data-reveal>
          <h2>Projenizi konuşalım<span>.</span></h2>
          <p>Keşif, kurulum ve teknik destek için bize yazın.</p>
          <a className="more" href={`mailto:${email}`}>{email} <Icon name="arrow-up-right" /></a>
        </div>
        <div id="teklif" data-reveal>
          <h3>Teklif talebi</h3>
          <QuoteForm email={email} />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#icerik">İçeriğe geç</a>
      <Header />
      <main id="icerik">
        <Hero />
        <Services />
        <About />
        <FAQ />
        <Contact />
      </main>
      <footer className="wrap">
        <Brand />
        <a className="more" href="#ana-sayfa">Başa dön <Icon name="arrow-up" /></a>
      </footer>
      <ScrollReveals />
    </>
  );
}
