"use client";

import { useEffect } from "react";

export function ScrollObserver() {
  useEffect(() => {
    let timer: number | undefined;
    const root = document.documentElement;

    const onScroll = () => {
      if (root.dataset.scrolling !== "true") {
        root.dataset.scrolling = "true";
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        delete root.dataset.scrolling;
      }, 900);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      delete root.dataset.scrolling;
    };
  }, []);

  return null;
}
