import Header from "./Header";
import Hero from "./Hero";
import QuoteForm from "./QuoteForm";
import ScrollReveals from "./ScrollReveals";
import { Brand, Icon, LanguageSwitcher, SectionLinks } from "./ui";

const email = "info@maftech.com.tr";

function Services({ label, services }) {
  return (
    <section className="wrap services" id="hizmetlerimiz" aria-label={label}>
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

function About({ label, about }) {
  return (
    <section className="about" id="hakkimizda">
      <div className="wrap split">
        <picture data-reveal>
          <source srcSet="/assets/images/montaj.webp" type="image/webp" />
          <img loading="lazy" src="/assets/images/montaj.jpg" width="880" height="587" alt={about.alt} />
        </picture>
        <div data-reveal>
          <p className="label">{label}</p>
          <h2>{about.title[0]} <br />{about.title[1]}<span>.</span></h2>
          <p>{about.intro}</p>
          <p>{about.details}</p>
          <a className="more" href="#iletisim">{about.contact} <Icon name="arrow-up-right" /></a>
        </div>
      </div>
    </section>
  );
}

function FAQ({ faq }) {
  return (
    <section className="wrap split faq" id="sss">
      <h2 data-reveal>{faq.title[0]} <br />{faq.title[1]}<span>.</span></h2>
      <div data-reveal>
        {faq.questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact({ contact, form }) {
  return (
    <section className="contact" id="iletisim">
      <div className="wrap split">
        <div data-reveal>
          <h2>{contact.title}<span>.</span></h2>
          <p>{contact.intro}</p>
          <a className="more" href={`mailto:${email}`}>{email} <Icon name="arrow-up-right" /></a>
        </div>
        <div id="teklif" data-reveal>
          <h3>{contact.quote}</h3>
          <QuoteForm email={email} copy={form} />
        </div>
      </div>
    </section>
  );
}

function Footer({ lang, copy }) {
  const { nav, footer } = copy;

  return (
    <footer className="site-footer" id="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand home={nav.home} tagline={nav.tagline} />
            <p>{footer.description}</p>
          </div>
          <nav className="footer-links" aria-labelledby="footer-links-title">
            <h2 id="footer-links-title">{footer.links}</h2>
            <SectionLinks nav={nav} />
          </nav>
          <div className="footer-links">
            <h2>{footer.contact}</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <a className="footer-quote" href="#teklif">{copy.hero.quote} <Icon name="arrow-up-right" /></a>
          </div>
          <a className="back-to-top" href="#ana-sayfa" aria-label={copy.backToTop}>
            <span>{copy.backToTop}</span>
            <Icon name="arrow-up" />
          </a>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Maftech {footer.company}</small>
          <LanguageSwitcher lang={lang} label={nav.language} />
        </div>
      </div>
    </footer>
  );
}

export default function Home({ lang, copy }) {
  return (
    <>
      <a className="skip" href="#icerik">{copy.skip}</a>
      <Header lang={lang} nav={copy.nav} />
      <main id="icerik">
        <Hero hero={copy.hero} services={copy.nav.services} />
        <Services label={copy.nav.services} services={copy.services} />
        <About label={copy.nav.about} about={copy.about} />
        <FAQ faq={copy.faq} />
        <Contact contact={copy.contact} form={copy.form} />
      </main>
      <Footer lang={lang} copy={copy} />
      <ScrollReveals />
    </>
  );
}
