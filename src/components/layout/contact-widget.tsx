"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Mail, MessageSquareText, Phone } from "lucide-react";
import { company } from "@/data/company";

export function ContactWidget() {
  const [showTop, setShowTop] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 650);
    const outside = (event: PointerEvent) => {
      if (menu.current && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open = false;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  return (
    <aside aria-label="Quick contact" className="floating-tools">
      {showTop && <button type="button" className="floating-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowUp size={21} aria-hidden /></button>}
      <details ref={menu} onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}>
        <summary aria-label="Contact options"><MessageSquareText size={22} aria-hidden /></summary>
        <ul>
          <li><a href={`tel:${company.phoneUri}`}><Phone size={16} aria-hidden /> Call</a></li>
          <li><a href={`mailto:${company.email}`}><Mail size={16} aria-hidden /> Email</a></li>
          <li><Link href="/request-quote" onClick={() => { if (menu.current) menu.current.open = false; }}>Request a Quote</Link></li>
        </ul>
      </details>
    </aside>
  );
}
