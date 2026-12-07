"use client";

import Image from "next/image";
import { useState } from "react";

interface PhotoProps {
  src: string;
  alt: string;
  /** Tells the browser how wide the photo is shown, so it downloads the right size. */
  sizes: string;
  /** Load straight away. Use for the photo at the top of the page only. */
  eager?: boolean;
  className?: string;
}

/**
 * A photo that fills its parent. The parent must be `relative` and should
 * have a background colour or gradient: that shows while the photo loads,
 * and stays in place if the photo can't be loaded.
 */
export function Photo({ src, alt, sizes, eager = false, className = "" }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
