"use client";
import ZarVeraMark from "@/components/ZarVeraMark";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/Icons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { whatsappUrl } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/bottles", label: "Bottles" },
  { href: "/industries", label: "Industries" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => { document.removeEventListener("keydown", closeOnEscape); document.removeEventListener("pointerdown", closeOutside); };
  }, [open]);
  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="ZarVera home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><ZarVeraMark id="zv-header" /></span>
          <span className="brand-copy">
            <strong>ZarVera</strong>
            <small>PURE IN EVERY DROP</small>
          </span>
        </Link>
        <button type="button" ref={menuButton} aria-controls="site-navigation" className="mobile-menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={23}/>
        </button>
        <nav id="site-navigation" className={"main-nav " + (open ? "is-open" : "")} aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <LanguageSwitcher />
          <a className="button button-primary nav-quote" href={whatsappUrl("Hello ZarVera, I would like to request a quotation for customized bottled water.")} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" size={17}/> Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
