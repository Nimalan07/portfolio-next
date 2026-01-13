"use client";
import { useEffect } from "react";

export default function CursorGlow() {
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");

    const move = (e) => {
      if (!glow) return;

      const size = 120;
      const x = e.clientX - size / 2;
      const y = e.clientY - size / 2;

      glow.style.transform = `translate(${x}px, ${y}px)`;
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return <div id="cursor-glow"></div>;
}
