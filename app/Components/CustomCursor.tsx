"use client";

import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      // Direct DOM update - koi re-render nahi hota
      cursor.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const shouldHover = !!target.closest("a, button, .cursor-hover");

      // Sirf tab class update karo jab state actually change ho
      if (shouldHover !== isHoveringRef.current) {
        isHoveringRef.current = shouldHover;
        if (shouldHover) {
          cursor.classList.add("cursor-hover-state");
        } else {
          cursor.classList.remove("cursor-hover-state");
        }
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="hidden fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border-2 bg-[var(--text-color)] w-[60px] h-[60px] transition-[width,height,background-color,opacity] duration-150 ease-out cursor-custom lg:flex justify-center items-center"
      
    >
        <span className="text-[var(--second-text-color)] text-sm CusorName">Move</span>
    </div>
  );
};

export default CustomCursor;