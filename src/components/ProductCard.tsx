'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { formatVnd } from '@/lib/api';
import type { Product } from '@/types';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inStock = product.status === 'IN_STOCK';

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [justAdded]);

  const handleAdd = () => {
    if (!inStock) return;
    addItem(product, 1);
    setJustAdded(true);
  };

  return (
    <article className="group flex flex-col">
      {/* Gallery-First Minimal Studio Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F5F3EF]">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full focus-visible:outline-offset-[-2px]"
          aria-label={`Xem chi tiết ${product.name}`}
        >
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Minimal Out-of-Stock Indicator Only (Zero Clutter on In-Stock Photos) */}
        {!inStock && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-sm border border-[#E5DFD5] bg-[#FAF8F5]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#57534E] backdrop-blur-xs">
            Tạm hết
          </span>
        )}

        {/* Desktop Minimal Slide-Up Quick-Add Bar */}
        {inStock && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:block">
            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Thêm ${product.name} vào giỏ hàng`}
              className={`pointer-events-auto flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition-colors ${
                justAdded
                  ? 'border border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                  : 'border border-[#E5DFD5]/90 bg-[#FAF8F5]/92 text-[#1C1917] hover:border-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Đã thêm</span>
                </>
              ) : (
                <span>+ Thêm vào giỏ</span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* 2-Line Luxury Editorial Metadata */}
      <div className="pt-3.5">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8C7A6B]">
          {product.category_name}
        </p>

        <div className="mt-1 flex items-baseline justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="min-w-0 flex-1 text-[15px] font-medium leading-snug text-[#1C1917] transition-colors group-hover:text-[#92400E] line-clamp-1"
          >
            {product.name}
          </Link>
          <span className="shrink-0 text-[15px] font-semibold text-[#1C1917] tabular-nums">
            {formatVnd(product.price)}
          </span>
        </div>

        {/* Clean Mobile Action Button (Keeps Photography Unobstructed) */}
        {inStock && (
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Thêm ${product.name} vào giỏ hàng`}
            className={`mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors sm:hidden ${
              justAdded
                ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                : 'border-[#E5DFD5] bg-transparent text-[#1C1917] active:bg-[#F5F3EF]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Đã thêm</span>
              </>
            ) : (
              <span>+ Thêm vào giỏ</span>
            )}
          </button>
        )}
      </div>
    </article>
  );
}
