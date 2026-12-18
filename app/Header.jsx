"use client";

import { useEffect, useRef } from "react";
import { Brand, Icon, LanguageSwitcher, SectionLinks } from "./ui";

function Navigation({ nav }) {
  return (
    <nav className="navigation" aria-label={nav.main}>
      <a href="#ana-sayfa" aria-current="page">{nav.home}</a>
      <SectionLinks nav={nav} />
      <a className="mobile-contact" href="#iletisim">{nav.contact}</a>
    </nav>
  );
}

export default function Header({ lang, nav }) {
  const mobile = useRef(null);

  useEffect(() => {
    const menu = mobile.current;
    function dismissMenu(event) {
      if (menu.open && (!menu.contains(event.target) || (event.type === "click" && event.target.closest("a")))) {
        menu.open = false;
      }
    }
    function closeOnEscape(event) {
      if (menu.open && event.key === "Escape") {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    }
    document.addEventListener("click", dismissMenu);
    document.addEventListener("focusin", dismissMenu);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", dismissMenu);
      document.removeEventListener("focusin", dismissMenu);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="wrap header">
      <Brand home={nav.home} tagline={nav.tagline} />
      <Navigation nav={nav} />
      <LanguageSwitcher lang={lang} label={nav.language} compact />
      <a className="button dark" href="#iletisim">{nav.contact} <Icon name="arrow-up-right" /></a>
      <details className="mobile-menu" ref={mobile}>
        <summary className="circle" aria-label={nav.menu}><Icon name="list" /></summary>
        <Navigation nav={nav} />
      </details>
    </header>
  );
}
