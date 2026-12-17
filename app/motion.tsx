"use client";
import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  MotionConfig,
  motion,
  useScroll,
  useReducedMotion,
  useInView,
} from "framer-motion";
import { money } from "./courses";

// Add animation classes only on entry. Server-rendered content stays visible without JS.
export function MotionSystem({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          target.classList.toggle("entered", isIntersecting);
      },
      { rootMargin: "24px 0px" },
    );
    const targets = document.querySelectorAll<HTMLElement>(
      ".section .tag,.section h2,.pair>div,.trust a,.bento article,.timeline li,.gallery,.terms,.feature,footer,.marquee,.section .grid>div,table",
    );
    targets.forEach((el) => {
      el.style.setProperty(
        "--order",
        String(Array.from(el.parentElement!.children).indexOf(el) % 6),
      );
      observer.observe(el);
    });
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    function spotlight(event: PointerEvent) {
      if (!fine.matches || event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest<HTMLElement>(
        ".bento article,.split,.result",
      );
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", event.clientX - rect.left + "px");
      card.style.setProperty("--y", event.clientY - rect.top + "px");
    }
    document.addEventListener("pointermove", spotlight, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("pointermove", spotlight);
    };
  }, [reduced]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Progress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="reading"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
export function Indicator({ id }: { id: string }) {
  return (
    <motion.i
      aria-hidden
      layoutId={id}
      transition={{ type: "spring", stiffness: 370, damping: 36 }}
    />
  );
}
export function NumberTicker({
  value,
  percent = false,
}: {
  value: number;
  percent?: boolean;
}) {
  const node = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);
  const visible = useInView(node, { once: !percent });
  const reduced = useReducedMotion();
  const label = percent ? value + "%" : money(value);
  useEffect(() => {
    const el = node.current;
    if (!el || !visible || reduced) return;
    const animation = animate(percent ? 0 : previous.current, value, {
      duration: percent ? 0.86 : 0.36,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        previous.current = v;
        el.textContent = percent ? Math.round(v) + "%" : money(Math.round(v));
      },
      onComplete() {
        el.textContent = label;
      },
    });
    return () => animation.stop();
  }, [visible, reduced, value, label, percent]);
  return (
    <>
      <span className="sr-only">{label}</span>
      <span className="ticker" aria-hidden ref={node}>
        {label}
      </span>
    </>
  );
}
