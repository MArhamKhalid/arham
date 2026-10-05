"use client";

import { useEffect, useRef } from "react";

type GridDot = {
  x: number;
  y: number;
  currentSize: number;
  targetSize: number;
  isScaling: boolean;
  scaleProgress: number;
};

const DotsBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let dots: GridDot[] = [];
    const spacing = 32;
    const normalSize = 1.5; // Sabhi dots ka initial/default size ek jaisa

    const initGrid = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      dots = [];

      for (let x = spacing; x < canvas.width; x += spacing) {
        for (let y = spacing; y < canvas.height; y += spacing) {
          dots.push({
            x,
            y,
            currentSize: normalSize,
            targetSize: normalSize,
            isScaling: false,
            scaleProgress: 0,
          });
        }
      }
    };

    initGrid();
    window.addEventListener("resize", initGrid);

    const getForegroundColor = () => {
      return (
        getComputedStyle(document.documentElement)
          .getPropertyValue("--foreground")
          .trim() || "#ffffff"
      );
    };

    // Har kuch der mein alag-alag random dots ka group select hoga aur animate karega
    const triggerRandomSequence = () => {
      if (dots.length === 0) return;

      // Kareeb 8% random dots ko ek baar mein pick karenge
      const countToSelect = Math.floor(dots.length * 0.10);

      for (let i = 0; i < countToSelect; i++) {
        const randomIndex = Math.floor(Math.random() * dots.length);
        const dot = dots[randomIndex];
        
        if (!dot.isScaling) {
          dot.isScaling = true;
          dot.targetSize = normalSize * 1.4; // Scale up max size
          dot.scaleProgress = 0;
        }
      }
    };

    // Har 1.4 seconds mein naye random dots trigger honge (First, Second, Third sequence wave ki tarah)
    const intervalId = setInterval(triggerRandomSequence, 1400);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = getForegroundColor();

      dots.forEach((dot) => {
        if (dot.isScaling) {
          dot.scaleProgress += 0.045; // Animation speed

          // Sine wave use karke smooth scale up aur scale down (0 se Math.PI tak)
          if (dot.scaleProgress <= Math.PI) {
            const factor = Math.sin(dot.scaleProgress);
            dot.currentSize = normalSize + (dot.targetSize - normalSize) * factor;
          } else {
            dot.isScaling = false;
            dot.currentSize = normalSize;
          }
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.currentSize, 0, Math.PI * 2);
        ctx.fillStyle = color;
        // Jab dot scale up ho raha ho toh opacity thodi zyada bright ho jaye gi
        ctx.globalAlpha = dot.isScaling ? 0.85 : 0.3;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      clearInterval(intervalId);
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", initGrid);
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