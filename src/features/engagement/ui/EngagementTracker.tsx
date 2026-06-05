"use client";

import { useEffect } from "react";
import { track } from "../lib/track";

export function EngagementTracker() {
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > document.body.scrollHeight * 0.4) {
        track("scroll_depth");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
