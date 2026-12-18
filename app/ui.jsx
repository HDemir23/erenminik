export function Icon({ name }) {
  return (
    <svg aria-hidden="true">
      <use xlinkHref={`/assets/icons.svg#${name}`} />
    </svg>
  );
}

export function SectionLinks({ nav }) {
  return (
    <>
      <a href="#hizmetlerimiz">{nav.services}</a>
      <a href="#hakkimizda">{nav.about}</a>
      <a href="#sss">{nav.faq}</a>
    </>
  );
}

export function LanguageSwitcher({ lang, label, compact = false }) {
  return (
    <nav className={compact ? "languages" : "footer-languages"} aria-label={label}>
      <a href="/" hrefLang="tr" lang="tr" aria-label="Türkçe" aria-current={lang === "tr" ? "page" : undefined}>
        {compact ? "TR" : "Türkçe"}
      </a>
      <a href="/en/" hrefLang="en" lang="en" aria-label="English" aria-current={lang === "en" ? "page" : undefined}>
        {compact ? "EN" : "English"}
      </a>
    </nav>
  );
}

export function Brand({ home, tagline }) {
  return (
    <a className="brand" href="#ana-sayfa" aria-label={`Maftech · ${home}`}>
      <svg viewBox="0 0 480 142" role="img" aria-label={`Maftech ${tagline}`}>
        <rect width="480" height="104" rx="17" />
        <rect x="5" y="5" width="222" height="94" rx="13" fill="#fffdfa" />
        <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          {/* maf */}
          <path d="M29 76V55Q29 42 43 42H51Q65 42 65 55V76M65 55Q65 42 79 42H87Q101 42 101 55V76" />
          <path d="M144 42H153Q165 42 165 53V65Q165 76 153 76H127Q115 76 115 67Q115 58 127 58H165" />
          <path d="M180 76V42Q180 30 193 30H204M180 44H201" />
          {/* tech */}
          <g stroke="#fff">
            <path d="M250 31V75M240 44H265" />
            <path d="M320 76H291Q277 76 277 63V55Q277 43 291 43H312Q326 43 326 55V60H277" />
            <path d="M388 43H354Q340 43 340 56V63Q340 76 354 76H388" />
            <path d="M403 31V76M403 43H436Q451 43 451 57V76" />
          </g>
        </g>
        <text x="240" y="134" textAnchor="middle" textLength="394" lengthAdjust="spacingAndGlyphs">{tagline}</text>
      </svg>
    </a>
  );
}
