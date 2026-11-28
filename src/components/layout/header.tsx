"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { company } from "@/data/company";
import { industries } from "@/data/industries";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { Photo } from "@/components/shared/photo";
import { ProfileLink } from "@/components/shared/primitives";
import { Button } from "@/components/ui/button";

const dropdowns = {
  "/services": services.map((item) => ({ title: item.title, link: `/services/${item.slug}` })),
  "/industries": industries.map((item) => ({ title: item.title, link: `/industries/${item.slug}` })),
};
type Dropdown = keyof typeof dropdowns;
const isDropdown = (href: string): href is Dropdown => href === "/services" || href === "/industries";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<Dropdown | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mobile = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 36);
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(null);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  useEffect(() => {
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) mobile.current?.close();
    };
    const query = window.matchMedia("(min-width: 1140px)");
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !open) return;
    setOpen(null);
    nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
  }

  function closeDrawer() {
    mobile.current?.close();
  }

  return (
    <>
      <div className="utility">
        <div className="wrap utility-inner">
          <div className="utility-contact">
            <a href={`tel:${company.phoneUri}`}><Phone size={14} aria-hidden /> {company.phone}</a>
            <a href={`mailto:${company.email}`} className="utility-email"><Mail size={14} aria-hidden /> {company.email}</a>
            <Link href="/contact#location" className="utility-location"><MapPin size={15} aria-hidden /> {company.shortLocation}</Link>
          </div>
          <ProfileLink className="utility-profile" />
        </div>
      </div>
      <header className="site-header" data-home={pathname === "/"} data-scrolled={scrolled}>
        <div className="wrap header-inner">
          <Link href="/" prefetch={false} aria-label="Perfect Engineering home" className="brand-link" onClick={() => setOpen(null)}>
            <Photo className="brand-color" asset="perfect-engineering-wordmark" sizes="190px" alt="" />
            {pathname === "/" && <Photo className="brand-white" asset="perfect-engineering-white-wordmark" sizes="190px" alt="" />}
          </Link>
          <nav ref={nav} aria-label="Main navigation" className="desktop-nav" onKeyDown={closeMenu}
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(null);
            }}>
            <ul>
              {navigation.map(({ label, href }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href} className={active ? "nav-active" : undefined}>
                    <Link href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(null)}>{label}</Link>
                    {isDropdown(href) && (
                      <button type="button" className="nav-toggle" aria-label={`Browse ${label.toLowerCase()}`} aria-expanded={open === href}
                        aria-controls={`submenu${href.replace("/", "-")}`} onClick={(event) => {
                          event.currentTarget.focus();
                          setOpen(open === href ? null : href);
                        }}>
                        <ChevronDown size={15} aria-hidden />
                      </button>
                    )}
                    {isDropdown(href) && (
                      <div className="mega-menu" id={`submenu${href.replace("/", "-")}`} hidden={open !== href}>
                        <div className="mega-summary">
                          <span>Perfect Engineering</span>
                          <p>{label === "Services" ? "Fabrication and erection services" : "Explore our industry solutions"}</p>
                          <Link href={href} onClick={() => setOpen(null)}>View all {label.toLowerCase()}</Link>
                        </div>
                        <ul className="mega-links">
                          {dropdowns[href].map((item) => <li key={item.link}><Link href={item.link} onClick={() => setOpen(null)}>{item.title}</Link></li>)}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <Button asChild size="small" className="nav-quote"><Link href="/request-quote" prefetch={false}>Request a Quote</Link></Button>
          <button ref={menuButton} className="mobile-trigger icon-control" type="button" aria-label="Open menu"
            aria-haspopup="dialog" onClick={() => mobile.current?.showModal()}><Menu size={24} aria-hidden /></button>
        </div>
      </header>
      <dialog className="mobile-drawer" ref={mobile} aria-labelledby="mobile-menu-heading" onClose={() => menuButton.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) closeDrawer(); }}>
        <div className="drawer-panel">
          <div className="drawer-heading">
            <h2 id="mobile-menu-heading">Menu</h2>
            <button type="button" className="icon-control" aria-label="Close menu" onClick={closeDrawer} autoFocus><X size={24} aria-hidden /></button>
          </div>
          <nav aria-label="Mobile navigation">
            <ul>
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeDrawer}>{label}</Link>
                  {isDropdown(href) && (
                    <details>
                      <summary>Browse {label.toLowerCase()} <ChevronDown size={15} aria-hidden /></summary>
                      <ul>{dropdowns[href].map((item) => <li key={item.link}><Link href={item.link} onClick={closeDrawer}>{item.title}</Link></li>)}</ul>
                    </details>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <Button asChild><Link href="/request-quote" onClick={closeDrawer}>Request a Quote</Link></Button>
          <ProfileLink className="drawer-download" />
        </div>
      </dialog>
    </>
  );
}
