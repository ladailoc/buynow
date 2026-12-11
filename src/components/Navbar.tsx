'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, PackageCheck, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/products', label: 'Sản phẩm' },
  { href: '/about', label: 'Giới thiệu' },
  { href: '/orders/lookup', label: 'Tra cứu đơn hàng' },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalQuantity, hydrated } = useCart();
  const [open, setOpen] = useState(false);
  const [badgeAnimating, setBadgeAnimating] = useState(false);
  const prevQtyRef = useRef<number | null>(null);

  const displayCount = hydrated ? totalQuantity : 0;

  useEffect(() => {
    if (!hydrated) return;
    if (prevQtyRef.current === null) {
      prevQtyRef.current = totalQuantity;
      return;
    }
    if (prevQtyRef.current !== totalQuantity) {
      prevQtyRef.current = totalQuantity;
      setBadgeAnimating(true);
      const timer = setTimeout(() => setBadgeAnimating(false), 450);
      return () => clearTimeout(timer);
    }
  }, [totalQuantity, hydrated]);

  // Close mobile drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isRouteActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F5]/98 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Editorial Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 py-1 text-[#1C1917]"
        >
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#1C1917] text-[10px] font-semibold tracking-[0.14em] text-[#1C1917] transition-colors group-hover:bg-[#1C1917] group-hover:text-[#FAF8F5]">
            BN
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[1.2rem] font-semibold leading-none tracking-[-0.02em] text-[#1C1917] whitespace-nowrap">
              {siteConfig.brandName}
            </span>
            <span className="mt-1 text-[8.5px] font-medium uppercase leading-none tracking-[0.28em] text-[#78716C]">
              ATELIER
            </span>
          </span>
        </Link>

        {/* Centered Editorial Nav Links with Hairline Indicator */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-[11.5px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                  active
                    ? 'font-semibold text-[#1C1917]'
                    : 'font-medium text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#92400E] transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Minimal Search & Cart Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/products"
            aria-label="Tìm sản phẩm"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-[#44403C] transition-colors hover:bg-[#F5F3EF] hover:text-[#1C1917] sm:inline-flex"
          >
            <Search className="h-[17px] w-[17px] stroke-[1.6]" />
          </Link>

          <Link
            href="/cart"
            aria-label={`Giỏ hàng (${displayCount} sản phẩm)`}
            className="inline-flex min-h-9 items-center gap-1.5 border-b border-transparent py-1 text-[11.5px] font-semibold uppercase tracking-[0.13em] text-[#1C1917] transition-colors hover:border-[#92400E] hover:text-[#92400E]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 stroke-[1.6]" />
            <span className="whitespace-nowrap">
              Giỏ hàng{' '}
              <span
                className={`tabular-nums ${
                  badgeAnimating ? 'inline-block animate-cart-pop text-[#92400E]' : ''
                }`}
              >
                ({displayCount > 99 ? '99+' : displayCount})
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1C1917] hover:bg-[#F5F3EF] md:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            {open ? <X className="h-5 w-5 stroke-[1.6]" /> : <Menu className="h-5 w-5 stroke-[1.6]" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="animate-drawer-in border-t border-[#E5DFD5] bg-[#FAF8F5]/98 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Điều hướng di động" className="divide-y divide-[#E5DFD5]/70">
            {navLinks.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center justify-between py-2.5 text-xs uppercase tracking-[0.14em] ${
                    active ? 'font-semibold text-[#92400E]' : 'font-medium text-[#44403C]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#92400E]" />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 grid gap-2 border-t border-[#E5DFD5] pt-3">
            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="flex min-h-10 items-center gap-2.5 rounded-md border border-[#E5DFD5] bg-white px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#44403C] hover:bg-[#F5F3EF]"
            >
              <Search className="h-4 w-4 text-[#78716C]" />
              <span>Tìm kiếm sản phẩm</span>
            </Link>
            <Link
              href="/orders/lookup"
              onClick={() => setOpen(false)}
              className="flex min-h-10 items-center gap-2.5 rounded-md border border-[#E5DFD5] bg-[#F5F3EF] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#92400E] hover:bg-[#EDE8DF]"
            >
              <PackageCheck className="h-4 w-4 text-[#92400E]" />
              <span>Kiểm tra trạng thái đơn hàng</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
