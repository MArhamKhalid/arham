"use client";

import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      cursor.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const shouldHover = !!target.closest("a, button, .cursor-hover");

      if (shouldHover !== isHoveringRef.current) {
        isHoveringRef.current = shouldHover;
        cursor.classList.toggle("cursor-hover-state", shouldHover);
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
      className="hidden fixed top-0 left-0 pointer-events-none z-[9999] rounded-full w-[30px] h-[30px] p-0.5 transition-[width,height,background-color,opacity] duration-150 ease-out cursor-custom lmd:flex justify-center items-center"
      
    >
      <img src="/assets/img/cursor.png" alt="Cursor" className="w-full h-full -rotate-40"/>
        {/* <span className="text-[var(--second-text-color)] text-sm font-bold CusorName">Move</span> */}
    </div>
  );
};

export default CustomCursor;