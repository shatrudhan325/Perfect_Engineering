"use client";

import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { getImage } from "@/data/images";
import type { MediaItem } from "@/data/media";
import { Photo } from "@/components/shared/photo";

export function MediaCatalog({ items, categories, kind }: { items: MediaItem[]; categories: readonly string[]; kind: "gallery" | "equipment" | "bento" }) {
  const [filter, setFilter] = useState("");
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const sourceButton = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const matching = filter ? items.filter((item) => item.category === filter) : items;
  const visible = kind === "bento" ? matching.slice(0, 5) : matching;
  const selected = visible[active] ?? visible[0];
  const selectedImage = getImage(selected.image);

  function go(direction: number) {
    setZoom(false);
    setActive((index) => (index + direction + visible.length) % visible.length);
    viewport.current?.scrollTo(0, 0);
  }

  function dismiss() {
    dialog.current?.close();
  }

  function keys(event: KeyboardEvent<HTMLDialogElement>) {
    if (zoom && event.target === viewport.current) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      go(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <div>
      <div className="media-filters" role="group" aria-label={kind === "equipment" ? "Equipment categories" : "Gallery categories"}>
        {["", ...categories].map((category) => (
          <button type="button" key={category} aria-pressed={category === filter} onClick={() => { setFilter(category); setActive(0); }}>
            {category || (kind === "equipment" ? "All equipment" : "All photos")}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {kind === "equipment" ? "equipment items" : "photographs"}</p>
      <div className={`media-grid media-${kind}`}>
        {visible.map((item, index) => {
          const image = getImage(item.image);
          const title = item.title ?? image.caption;
          return (
            <figure key={item.image}>
              <button type="button" aria-label={`Open image: ${title}`} aria-haspopup="dialog"
                onClick={(event) => {
                  sourceButton.current = event.currentTarget;
                  setActive(index);
                  setZoom(false);
                  dialog.current?.showModal();
                }}>
                <Photo asset={item.image} sizes="(max-width: 600px) 92vw, (max-width: 960px) 45vw, 360px" />
                <span className="media-expand" aria-hidden="true"><Expand size={18} /></span>
              </button>
              <figcaption><span>{item.category}</span><h3>{title}</h3>{item.description && <p>{item.description}</p>}</figcaption>
            </figure>
          );
        })}
      </div>
      <dialog ref={dialog} className="lightbox" aria-labelledby="lightbox-title" onKeyDown={keys}
        onClose={() => { setZoom(false); sourceButton.current?.focus(); }}>
        <div className="lightbox-header">
          <p aria-live="polite">{active + 1} / {visible.length}</p>
          <div>
            <button className="icon-control" type="button" aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom}
              onClick={() => { setZoom(!zoom); viewport.current?.scrollTo(0, 0); }}>{zoom ? <ZoomOut size={23} aria-hidden /> : <ZoomIn size={23} aria-hidden />}</button>
            <button className="icon-control" type="button" aria-label="Close image preview" autoFocus onClick={dismiss}><X size={25} aria-hidden /></button>
          </div>
        </div>
        <div className="lightbox-main">
          <button className="icon-control lightbox-prev" type="button" aria-label="Previous image" disabled={visible.length === 1} onClick={() => go(-1)}><ChevronLeft size={26} aria-hidden /></button>
          <div className="lightbox-viewport" ref={viewport} tabIndex={zoom ? 0 : undefined}
            role={zoom ? "region" : undefined} aria-label={zoom ? "Zoomed photograph" : undefined} data-zoom={zoom}
            onTouchStart={(event) => {
              if (zoom || event.touches.length !== 1) return;
              const { clientX, clientY } = event.touches[0];
              swipeStart.current = { x: clientX, y: clientY };
            }}
            onTouchCancel={() => { swipeStart.current = null; }}
            onTouchEnd={(event) => {
              const start = swipeStart.current;
              swipeStart.current = null;
              if (!start || !event.changedTouches.length) return;
              const { clientX, clientY } = event.changedTouches[0];
              const delta = start.x - clientX;
              if (Math.abs(delta) > 55 && Math.abs(delta) > Math.abs(start.y - clientY)) go(delta > 0 ? 1 : -1);
            }}>
            <Photo key={selected.image} asset={selected.image} sizes="(max-width: 600px) 100vw, 1100px" quality={85} />
          </div>
          <button className="icon-control lightbox-next" type="button" aria-label="Next image" disabled={visible.length === 1} onClick={() => go(1)}><ChevronRight size={26} aria-hidden /></button>
        </div>
        <div className="lightbox-caption" aria-live="polite"><h2 id="lightbox-title">{selected.title ?? selectedImage.caption}</h2><p>{selected.description ?? selected.category}</p></div>
      </dialog>
    </div>
  );
}
