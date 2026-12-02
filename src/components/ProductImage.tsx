"use client";

import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

type Props = { src: string; alt: string; className?: string; eager?: boolean };

/** <img> simples (o CDN do Unsplash já redimensiona) com fallback estilizado caso a imagem falhe */
export function ProductImage({ src, alt, className = "", eager }: Props) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--color-brand)_35%,transparent),transparent_60%),linear-gradient(135deg,#1b1b20,#0f0f12)] ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="size-1/4 max-w-12 text-brand/70" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
