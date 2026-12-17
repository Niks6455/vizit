"use client";

import { useEffect } from "react";

function isInView(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const vw = window.innerWidth || document.documentElement.clientWidth;
  if (rect.width === 0 && rect.height === 0) return false;
  return rect.bottom > 0 && rect.top < vh && rect.right > 0 && rect.left < vw;
}

function markShown(el: HTMLElement) {
  el.dataset.revealed = "true";
  // Inline styles survive React re-renders (components don't set style props).
  el.style.opacity = "1";
  el.style.transform = "none";
  el.style.filter = "none";
}

function revealEl(el: HTMLElement, animate: boolean) {
  if (el.dataset.revealed === "true") return;

  if (!animate) {
    markShown(el);
    el.querySelectorAll<HTMLElement>("[data-stagger]").forEach(markShown);
    return;
  }

  markShown(el);

  const selector = el.hasAttribute("data-reveal-card")
    ? "[data-stagger]"
    : ":scope > [data-stagger]";

  const stagger = Array.from(el.querySelectorAll<HTMLElement>(selector));
  stagger.forEach((child, i) => {
    if (child.dataset.revealed === "true") return;
    child.dataset.revealed = "true";
    child.animate(
      [
        {
          opacity: 0,
          transform: "translate3d(0,14px,0)",
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          transform: "translate3d(0,0,0)",
          filter: "blur(0px)",
        },
      ],
      {
        duration: 800,
        delay: i * 90,
        easing: "cubic-bezier(0.2,0.8,0.2,1)",
        fill: "forwards",
      },
    );
  });
}

export function useRevealAnimations(
  root: React.RefObject<HTMLElement | null>,
  revision = 0,
) {
  useEffect(() => {
    if (!root.current) return;

    const elRoot = root.current;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;

    const revealTargets = Array.from(
      elRoot.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-card]"),
    );

    // Prepare targets for animation without leaving them stuck invisible
    // if the observer / HMR / React re-render races.
    if (!reduce) {
      revealTargets.forEach((el) => {
        if (el.dataset.revealed === "true") return;
        el.style.opacity = "0";
        el.style.transform = "translate3d(0, 16px, 0)";
        el.style.filter = "blur(10px)";
      });
    }

    const heroEls = Array.from(
      elRoot.querySelectorAll<HTMLElement>("[data-hero]"),
    );
    heroEls.forEach((el, i) => {
      markShown(el);
      if (reduce) return;
      el.animate(
        [
          {
            opacity: 0,
            transform: "translate3d(0,16px,0)",
            filter: "blur(10px)",
          },
          {
            opacity: 1,
            transform: "translate3d(0,0,0)",
            filter: "blur(0px)",
          },
        ],
        {
          duration: 850,
          delay: 80 + i * 70,
          easing: "cubic-bezier(0.2,0.8,0.2,1)",
          fill: "forwards",
        },
      );
    });

    const underline = elRoot.querySelector<HTMLElement>("[data-underline]");
    if (underline) {
      underline.dataset.revealed = "true";
      underline.style.transform = "scaleX(1)";
    }

    if (reduce) {
      revealTargets.forEach((el) => revealEl(el, false));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          revealEl(el, true);
          observer.unobserve(el);
        }
      },
      { threshold: [0, 0.05, 0.1, 0.2], rootMargin: "0px 0px -5% 0px" },
    );

    revealTargets.forEach((el) => {
      if (el.dataset.revealed === "true") return;
      if (isInView(el)) {
        revealEl(el, true);
        return;
      }
      observer.observe(el);
    });

    const safety = window.setTimeout(() => {
      revealTargets.forEach((el) => {
        if (el.dataset.revealed !== "true") revealEl(el, false);
      });
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [root, revision]);
}
