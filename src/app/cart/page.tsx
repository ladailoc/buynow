'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  PackageSearch,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatVnd } from '@/lib/api';

export default function CartPage() {
  const { items, totalQuantity, totalAmount, hydrated, updateQuantity, removeItem, clearCart } =
    useCart();

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="h-14 w-full animate-pulse rounded-2xl border border-[#E7E2DA] bg-white" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-2xl border border-[#E7E2DA] bg-white shadow-sm"
                />
              ))}
            </div>
            <div className="h-72 animate-pulse rounded-2xl border border-[#E7E2DA] bg-white shadow-sm lg:col-span-4" />
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl border border-dashed border-[#D6CFC4] bg-white p-10 text-center shadow-sm sm:p-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] text-[#78716C]">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h1 className="font-display mt-5 text-2xl font-semibold text-[#1C1917] sm:text-3xl">
              Giỏ hàng của bạn đang trống
            </h1>
            <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#57534E]">
              Hãy khám phá các thiết kế áo khoác blazer, sơ mi linen và quần tây tối giản tại BuyNow
              Atelier để bắt đầu đặt hàng nhanh không cần đăng nhập.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition hover:bg-[#B45309]"
              >
                <span>Khám phá bộ sưu tập</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/orders/lookup"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-white px-5 py-3 text-sm font-semibold text-[#1C1917] shadow-xs transition hover:bg-[#F5F3EF]"
              >
                <PackageSearch className="h-4 w-4 text-[#B45309]" />
                <span>Tra cứu đơn đã đặt</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-14 text-[#1C1917]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Crisp 2-Step Progress Indicator */}
        <div className="rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-sm sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#1C1917]">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#B45309] text-xs font-bold text-white">
                  1
                </span>
                <span>1. Giỏ hàng ({totalQuantity})</span>
              </div>

              <div className="h-px w-8 bg-[#E7E2DA] sm:w-12" />

              <Link
                href="/checkout"
                className="flex items-center gap-2.5 text-sm font-medium text-[#78716C] hover:text-[#1C1917]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E7E2DA] bg-[#FAF8F5] text-xs font-bold text-[#78716C]">
                  2
                </span>
                <span>2. Thông tin &amp; Thanh toán</span>
              </Link>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#B45309]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Tiếp tục mua sắm</span>
            </Link>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
              Bước 1 / 2 • Kiểm tra giỏ hàng
            </p>
            <div className="mt-1.5 flex items-center gap-3">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
                Giỏ hàng của bạn
              </h1>
              <span className="rounded-full border border-[#E7E2DA] bg-amber-50/80 px-3 py-1 text-xs font-bold text-[#92400E] tabular-nums">
                {totalQuantity} sản phẩm
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="rounded-lg px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
          >
            Xóa tất cả
          </button>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Line Items */}
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-sm transition hover:border-[#D6CFC4] sm:flex-row sm:items-center sm:p-5"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="block h-24 w-full shrink-0 overflow-hidden rounded-xl border border-[#E7E2DA] bg-[#F5F3EF] sm:w-28"
                >
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
                    {product.category_name}
                  </p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-0.5 block text-base font-bold text-[#1C1917] hover:text-[#92400E] line-clamp-2"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-[#57534E] tabular-nums">
                    Đơn giá: {formatVnd(product.price)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EF] pt-3 sm:border-t-0 sm:pt-0">
                  <div className="inline-flex items-center rounded-xl border border-[#E7E2DA] bg-[#FAF8F5]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="rounded-l-xl p-2.5 text-[#44403C] transition hover:bg-[#EFECE6] cursor-pointer"
                      aria-label={`Giảm số lượng ${product.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-9 text-center text-sm font-bold text-[#1C1917] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="rounded-r-xl p-2.5 text-[#44403C] transition hover:bg-[#EFECE6] cursor-pointer"
                      aria-label={`Tăng số lượng ${product.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="min-w-28 text-right text-base font-extrabold text-[#1C1917] tabular-nums">
                    {formatVnd(product.price * quantity)}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label={`Xóa ${product.name} khỏi giỏ hàng`}
                    className="rounded-xl p-2 text-[#A8A29E] transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Sticky Summary Card */}
          <aside className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">Tóm tắt đơn hàng</h2>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#57534E]">
                <span>Tổng số lượng</span>
                <span className="font-semibold text-[#1C1917] tabular-nums">
                  {totalQuantity} sản phẩm
                </span>
              </div>
              <div className="flex items-center justify-between text-[#57534E]">
                <span>Tạm tính</span>
                <span className="font-semibold text-[#1C1917] tabular-nums">
                  {formatVnd(totalAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#57534E]">
                <span>Phương thức hỗ trợ</span>
                <span className="font-medium text-[#44403C]">COD • Bank QR</span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#F5F3EF] pt-4">
              <span className="font-bold text-[#1C1917]">Tổng cộng dự kiến</span>
              <span className="text-xl font-extrabold text-[#B45309] tabular-nums">
                {formatVnd(totalAmount)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309]"
            >
              <span>Tiến hành đặt hàng</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-3 text-xs text-[#57534E]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Tổng tiền chính thức luôn được máy chủ tính toán và xác thực lại khi bạn xác nhận đặt
                hàng.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
