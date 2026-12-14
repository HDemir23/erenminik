"use client";

import { useEffect, useRef } from "react";
import { Brand, Icon } from "./ui";

function Navigation() {
  return (
    <nav aria-label="Ana menü">
      <a href="#ana-sayfa" aria-current="page">Ana Sayfa</a>
      <a href="#hizmetlerimiz">Hizmetlerimiz</a>
      <a href="#hakkimizda">Hakkımızda</a>
      <a href="#sss">Sıkça Sorulanlar</a>
    </nav>
  );
}

export default function Header() {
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
      <Brand />
      <Navigation />
      <a className="button dark" href="#iletisim">İletişime Geç <Icon name="arrow-up-right" /></a>
      <details className="mobile-menu" ref={mobile}>
        <summary className="circle" aria-label="Menü"><Icon name="list" /></summary>
        <Navigation />
      </details>
    </header>
  );
}
