"use client";
import { useEffect, useRef } from "react";

export default function Reveal({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add("active"),
      { threshold: 0.2 }
    );

    observer.observe(ref.current);
  }, []);

  return <div ref={ref} className="reveal">{children}</div>;
}
import Reveal from "./Reveal";

<Reveal>
  <Skills />
</Reveal>
