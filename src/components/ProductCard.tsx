"use client";

import { Plus, Users } from "lucide-react";
import { formatBRL } from "@/lib/format";
import type { Product } from "@/types";
import { ProductImage } from "./ProductImage";

type Props = { product: Product; onSelect: (p: Product) => void };

/** Card em lista: texto à esquerda, foto à direita (padrão de apps de delivery) */
export function ProductCard({ product, onSelect }: Props) {
  const soldOut = product.available === false;

  return (
    <button
      onClick={() => onSelect(product)}
      disabled={soldOut}
      className="group flex w-full items-stretch gap-4 rounded-3xl border border-line/60 bg-surface p-3 text-left transition hover:border-brand/40 hover:bg-surface-2 disabled:opacity-50 sm:p-4"
    >
      <div className="flex min-w-0 flex-1 flex-col py-1">
        {product.badge && !soldOut && (
          <span className="mb-1.5 w-fit rounded-full bg-brand/15 px-2 py-0.5 text-[11px] font-bold tracking-wide text-brand uppercase">
            {product.badge}
          </span>
        )}
        {soldOut && (
          <span className="mb-1.5 w-fit rounded-full bg-surface-3 px-2 py-0.5 text-[11px] font-bold tracking-wide text-muted uppercase">
            Esgotado
          </span>
        )}
        <h3 className="font-display text-[17px] leading-tight font-bold">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">{product.description}</p>
        {product.serves && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-subtle">
            <Users className="size-3.5" /> {product.serves}
          </p>
        )}
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="text-[17px] font-bold text-brand">{formatBRL(product.price)}</span>
          {product.oldPrice && <span className="text-xs text-subtle line-through">{formatBRL(product.oldPrice)}</span>}
        </div>
      </div>

      <div className="relative shrink-0">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="size-28 rounded-2xl transition duration-500 group-hover:scale-[1.03] sm:size-32"
        />
        {!soldOut && (
          <span className="absolute -right-1 -bottom-1 grid size-9 place-items-center rounded-full border-4 border-surface bg-brand text-brand-fg shadow-lg transition group-hover:scale-110 group-hover:border-surface-2">
            <Plus className="size-4" strokeWidth={3} />
          </span>
        )}
      </div>
    </button>
  );
}

/** Card grande para o carrossel de destaques */
export function FeaturedCard({ product, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(product)}
      className="group relative flex w-[72vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border border-line/60 bg-surface text-left transition hover:border-brand/40 sm:w-72"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="size-full transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" />
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold tracking-wide text-brand uppercase backdrop-blur-md">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-4 pt-1 pb-4">
        <h3 className="font-display text-lg leading-tight font-bold">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] text-muted">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-brand">{formatBRL(product.price)}</span>
            {product.oldPrice && <span className="text-xs text-subtle line-through">{formatBRL(product.oldPrice)}</span>}
          </div>
          <span className="grid size-10 place-items-center rounded-full bg-brand text-brand-fg shadow-lg shadow-brand/30 transition group-hover:rotate-90">
            <Plus className="size-5" strokeWidth={3} />
          </span>
        </div>
      </div>
    </button>
  );
}
