"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = -100;
    let y = -100;
    let ringX = x;
    let ringY = y;
    let frame = 0;
    const move = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const animate = () => {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
      frame = requestAnimationFrame(animate);
    };
    const hover = (event: Event) => {
      const interactive = (event.target as HTMLElement).closest("a,button,input,textarea");
      ring.current?.classList.toggle("is-hovering", Boolean(interactive));
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", hover);
    animate();
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", hover);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <><div ref={dot} className="cursor-dot" /><div ref={ring} className="cursor-ring" /></>;
}

