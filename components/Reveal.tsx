"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const revealIfInOrAboveView = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60) {
        setVisible(true);
        return true;
      }
      return false;
    };

    const rafId = window.requestAnimationFrame(() => {
      if (revealIfInOrAboveView()) return;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + 60
          ) {
            setVisible(true);
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
    );

    const onScroll = () => {
      if (revealIfInOrAboveView()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  );
}
