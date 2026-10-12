"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  src: string;
  fallback?: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

// Parent element par relative hona zaroori hai (fill ki wajah se)
export default function SteamImage({ src, fallback, alt, sizes, className, priority }: Props) {
  const [current, setCurrent] = useState(src);

  return (
    <Image
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => {
        if (fallback && current !== fallback) setCurrent(fallback);
      }}
    />
  );
}