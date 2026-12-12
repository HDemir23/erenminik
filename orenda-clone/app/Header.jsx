"use client";
import { useEffect, useState } from "react";
export default function Header() {
  const [open, setOpen] = useState(false);
  function closeMenu() {
    setOpen(false);
    document.getElementById("menu-icon")?.focus();
  }
  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);
  return (
    <>
      <div id="headerwrap" className="tf_box">
        <div className="header-icons tf_hide">
          <a
            id="menu-icon"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={(event) => {
              event.preventDefault();
              setOpen(!open);
            }}
            className="tf_inline_b tf_text_dec"
            href="#mobile-menu"
            aria-label="Menüyü aç"
          >
            <span className="menu-icon-inner tf_inline_b tf_vmiddle tf_overflow"></span>
            <span className="screen-reader-text">{"Menü"}</span>
          </a>
        </div>
        <header
          id="header"
          className="tf_box pagewidth tf_clearfix"
          itemScope
          itemType="https://schema.org/WPHeader"
        >
          <div className="header-bar tf_box">
            <div id="site-logo">
              <a href="#header" title="ERN Data">
                <img
                  src="/ern-data-logo.svg"
                  alt="ERN Data"
                  className="site-logo-image"
                  width="250"
                  data-tf-not-load="1"
                  fetchPriority="low"
                />
              </a>
            </div>
          </div>
          <div
            id="mobile-menu"
            className={`sidemenu sidemenu-off tf_scrollbar ${open ? "local-open" : ""}`}
          >
            <div className="navbar-wrapper tf_clearfix">
              <div className="social-widget tf_inline_b tf_vmiddle"></div>
              <nav
                id="main-nav-wrap"
                onClick={(event) => {
                  if (event.target.closest("a")) setOpen(false);
                }}
                itemScope
                itemType="https://schema.org/SiteNavigationElement"
              >
                <ul id="main-nav" className="main-nav tf_clearfix tf_box">
                  <li className="menu-item">
                    <a href="#services">Hizmetlerimiz</a>
                  </li>
                  <li className="menu-item">
                    <a href="#solutions">Çözümler</a>
                  </li>
                  <li className="menu-item">
                    <a href="#why-ern-data">Neden ERN Data?</a>
                  </li>
                  <li className="menu-item">
                    <a href="#about">Hakkımızda</a>
                  </li>
                  <li className="menu-item">
                    <a href="#contact">İletişim</a>
                  </li>
                  <li className="menu-item highlight-link">
                    <a href="#contact">Teklif Alın</a>
                  </li>
                </ul>
              </nav>
            </div>
            <a
              id="menu-icon-close"
              onClick={(event) => {
                event.preventDefault();
                closeMenu();
              }}
              aria-label="Menüyü kapat"
              className="tf_close tf_hide"
              href="#"
            >
              <span className="screen-reader-text">{"Menüyü kapat"}</span>
            </a>
          </div>
        </header>
      </div>
      {open && (
        <div
          className="local-menu-shade"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}
