"use client";

import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
};

const DotsBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: Dot[] = [];
    let animationId: number;

    // Canvas size window ke barabar
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Naya dot banane ka function
    const createDot = (): Dot => ({
      x: Math.random() * canvas.width,
      y: -10, // top se shuru
      size: Math.random() * 2 + 1, // 1px se 3px
      speed: Math.random() * 1 + 0.5, // fall speed
      opacity: Math.random() * 0.5 + 0.3,
    });

    // Initial dots
    const initialDotCount = 400;
    for (let i = 0; i < initialDotCount; i++) {
      const dot = createDot();
      dot.y = Math.random() * canvas.height; // shuru mein random position pe (spread out look)
      dots.push(dot);
    }

    // Get computed foreground color (theme-aware)
    const getForegroundColor = () => {
      return getComputedStyle(document.documentElement)
        .getPropertyValue("--foreground")
        // .trim() || "#ffffff";
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const color = getForegroundColor();

      dots.forEach((dot) => {
        dot.y += dot.speed;

        // Agar dot bottom se niche chala jaye, wapas top pe bhej do (infinite loop)
        if (dot.y > canvas.height + 10) {
          dot.y = -10;
          dot.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = dot.opacity;
        ctx.fill();
      });

      // Auto-multiply: har kuch frames mein naya dot add karo (max limit ke sath)
      if (dots.length < 280 && Math.random() < 0.05) {
        dots.push(createDot());
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default DotsBackground;  