"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

const REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const REVEAL_DURATION_S = 0.55;

/** Matches IntersectionObserver rootMargin "-64px" (viewport inset on all sides). */
function intersectsInsetViewport(el: Element, inset: number): boolean {
  const rect = el.getBoundingClientRect();
  const rootTop = inset;
  const rootLeft = inset;
  const rootBottom = window.innerHeight - inset;
  const rootRight = window.innerWidth - inset;
  return (
    rect.left < rootRight &&
    rect.right > rootLeft &&
    rect.top < rootBottom &&
    rect.bottom > rootTop
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    function syncFromDom() {
      const node = ref.current;
      if (!node) return;
      if (intersectsInsetViewport(node, 64)) {
        setVisible(true);
      }
    }

    syncFromDom();

    function onPageShow(e: PageTransitionEvent) {
      if (e.persisted) {
        syncFromDom();
      }
    }

    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
            return;
          }
        }
      },
      { root: null, rootMargin: "-64px", threshold: 0 },
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(28px)",
    transition: `opacity ${REVEAL_DURATION_S}s ${REVEAL_EASE} ${delay}s, transform ${REVEAL_DURATION_S}s ${REVEAL_EASE} ${delay}s`,
  };

  return (
    <div ref={ref} className={cn(className)} style={style}>
      {children}
    </div>
  );
}
