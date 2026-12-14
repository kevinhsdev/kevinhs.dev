"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./mercurio.css";

/** Mercúrio: the pill CTA with the liquid-metal ring; the tint is the site's light accent. */
export function MetalButton({
  children,
  onClick,
  href,
  download = true,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  /** Renders a download link instead of a button. */
  href?: string;
  /** With `href`: false makes it a plain link (arrow pointing right) instead of a download. */
  download?: boolean;
  className?: string;
}) {
  const metalRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = metalRef.current!;
    let off: (() => void) | undefined;
    let alive = true;
    const tint = getComputedStyle(el).getPropertyValue("--accent-strong").trim() || undefined;
    // the shader is heavy (WebGL + mask processing): load and mount it only near the screen
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        import("./metal-ring")
          .then(({ mountMetalRing }) => mountMetalRing(el, tint))
          .then((d) => (alive ? (off = d) : d()))
          .catch((err) => console.warn("metal: ficou o anel liso", err));
      },
      { rootMargin: "200px" },
    );
    // and never during the page load: the plain ring shows until then
    // (Safari has no requestIdleCallback: a timeout stands in)
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1000));
    const watch = () => idle(() => alive && io.observe(el), { timeout: 3000 });
    if (document.readyState === "complete") watch();
    else addEventListener("load", watch, { once: true });
    return () => {
      alive = false;
      removeEventListener("load", watch);
      io.disconnect();
      off?.();
    };
  }, []);
  // a download link points down and slides down; a button points right and slides right
  const down = href && download;
  const arrow = down ? "M8 3v10M4 9l4 4 4-4" : "M3 8h10M9 4l4 4-4 4";
  const inner = (
    <>
      <span ref={metalRef} className="metal-btn__metal" aria-hidden="true" />
      <span className="metal-btn__label">{children}</span>
      <span className="metal-btn__orb" aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d={arrow} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 16 16">
          <path d={arrow} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </>
  );
  return href ? (
    <a
      className={`metal-btn ${down ? "metal-btn--down" : ""} ${className}`}
      href={href}
      download={down || undefined}
    >
      {inner}
    </a>
  ) : (
    <button className={`metal-btn ${className}`} type="button" onClick={onClick}>
      {inner}
    </button>
  );
}
