"use client";

import { CheckCircle2, ClipboardCheck, Factory, Handshake, HardHat, ListChecks, MessagesSquare } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { workflow } from "@/data/company";

const icons = [MessagesSquare, ListChecks, ClipboardCheck, Factory, HardHat, CheckCircle2, Handshake];

export function Workflow() {
  const [active, setActive] = useState(0);
  const content = useRef<HTMLDivElement>(null);
  const previous = useRef(active);
  const Icon = icons[active];

  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;
    const panel = content.current;
    if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let current = true;
    let animation: { stop: () => void } | undefined;
    void import("motion/mini").then(({ animate }) => {
      if (current) animation = animate(panel, { opacity: [0.85, 1], transform: ["translateY(5px)", "translateY(0)"] }, { duration: 0.2 });
    }).catch(() => {});
    return () => { current = false; animation?.stop(); };
  }, [active]);

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!direction && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? workflow.length - 1 :
      (active + direction + workflow.length) % workflow.length;
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <>
      <div className="workflow-tabs" role="tablist" aria-label="Proposed project execution stages" onKeyDown={moveFocus}>
        {workflow.map(([label], index) => (
          <button key={label} type="button" role="tab" id={`step-${index}`} aria-selected={active === index}
            aria-controls="workflow-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>
            <span className="step-number">{String(index + 1).padStart(2, "0")}</span><span>{label}</span>
          </button>
        ))}
      </div>
      <div className="workflow-panel" role="tabpanel" id="workflow-panel" aria-labelledby={`step-${active}`} tabIndex={0}>
        <div key={active} ref={content}>
          <Icon size={26} aria-hidden />
          <div><h3>{workflow[active][0]}</h3><p>{workflow[active][1]}</p></div>
        </div>
      </div>
    </>
  );
}
