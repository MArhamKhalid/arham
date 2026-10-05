"use client";

import { useEffect, useState, ReactNode } from "react";

export default function RevealOnLoad({
  loading,
  minDelay = 900,
  children,
}: {
  loading: boolean;
  minDelay?: number;
  children: ReactNode;
}) {
  const [minTimePassed, setMinTimePassed] = useState(false);

  // Taake data fast aaye tab bhi, content turant "pop" na kare - thoda smooth interval guarantee hai
  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), minDelay);
    return () => clearTimeout(timer);
  }, [minDelay]);

  const ready = !loading && minTimePassed;

  return (
    <div
      className={`transition-all duration-700 ease-out
        ${ready
          ? "opacity-100 blur-0 scale-100"
          : "opacity-0 blur-md scale-[0.98] pointer-events-none select-none"}`}
    >
      {children}
    </div>
  );
}