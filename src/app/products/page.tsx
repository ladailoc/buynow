'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  ChevronDown,
  PackageX,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { fetchCategories, fetchProducts } from '@/lib/api';
import { ProductCard } from '@/components/ProductCard';
import type { Category, Product } from '@/types';

function ProductsSkeleton() {
  return (
    <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="overflow-hidden border border-[#E5DFD5] bg-white"
        >
          <div className="aspect-[4/3] animate-pulse bg-[#EFECE6]" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-20 animate-pulse bg-[#EFECE6]" />
            <div className="h-6 w-3/4 animate-pulse bg-[#EFECE6]" />
            <div className="h-4 w-full animate-pulse bg-[#F3EFE9]" />
            <div className="flex items-center justify-between border-t border-[#E5DFD5] pt-3">
              <div className="h-5 w-24 animate-pulse bg-[#EFECE6]" />
              <div className="h-9 w-28 animate-pulse bg-[#EFECE6]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get('category') || '';

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCategory(searchParams.get('category') || '');
  }, [searchParams]);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchProducts({
        q: q.trim() || undefined,
        category: category || undefined,
        sort,
      });
      setProducts(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi tải danh sách sản phẩm.');
    } finally {
      setLoading(false);
    }
  }, [q, category, sort]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchProducts({ q: q.trim() || undefined, category: category || undefined, sort })
      .then((list) => {
        if (active) setProducts(list);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Lỗi tải danh sách sản phẩm.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [q, category, sort]);

  const selectCategory = (slug: string) => {
    setCategory(slug);
    router.replace(slug ? `/products?category=${encodeURIComponent(slug)}` : '/products');
  };

  const resetFilters = () => {
    setQ('');
    setSort('newest');
    selectCategory('');
  };

  const hasActiveFilters = Boolean(q.trim() || category || sort !== 'newest');
  const activeCategoryObj = categories.find((c) => c.slug === category);

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20 text-[#161412]">
      {/* Editorial Minimal Header */}
      <section className="border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
                BuyNow Atelier • Bộ sưu tập
              </p>
              <h1 className="font-display mt-3 text-4xl font-normal tracking-tight text-[#161412] sm:text-5xl">
                {activeCategoryObj ? activeCategoryObj.name : 'Bộ sưu tập'}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                {activeCategoryObj
                  ? activeCategoryObj.description
                  : 'Tuyển chọn thiết kế tối giản từ sợi tự nhiên — lọc nhanh theo dòng sản phẩm, từ khóa và mức giá.'}
              </p>
            </div>

            <div className="shrink-0 text-xs font-medium uppercase tracking-[0.16em] text-[#78716C] tabular-nums">
              {loading ? 'Đang cập nhật...' : `${products.length} thiết kế`}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {/* Clean Horizontal Category Tabs (Bottom Underline Active State) */}
        <div className="border-b border-[#E5DFD5]">
          <div
            className="-mb-px flex items-center gap-7 overflow-x-auto"
            role="tablist"
            aria-label="Lọc danh mục trang phục"
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === ''}
              onClick={() => selectCategory('')}
              className={`shrink-0 border-b-2 pb-3.5 text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                category === ''
                  ? 'border-[#161412] font-semibold text-[#161412]'
                  : 'border-transparent font-medium text-[#78716C] hover:text-[#161412]'
              }`}
            >
              Tất cả
            </button>

            {categories.map((c) => {
              const active = category === c.slug;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectCategory(c.slug)}
                  className={`inline-flex shrink-0 items-baseline gap-1.5 border-b-2 pb-3.5 text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                    active
                      ? 'border-[#161412] font-semibold text-[#161412]'
                      : 'border-transparent font-medium text-[#78716C] hover:text-[#161412]'
                  }`}
                >
                  <span>{c.name}</span>
                  {typeof c.product_count === 'number' && (
                    <span className="text-[10px] tabular-nums opacity-70">
                      ({c.product_count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Search Input + Single-Arrow Select */}
        <div className="flex flex-col gap-3 border-b border-[#E5DFD5] py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
            <input
              type="text"
              inputMode="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm áo blazer, sơ mi Oxford, quần tây..."
              aria-label="Tìm kiếm trang phục"
              className="w-full bg-transparent py-2 pl-7 pr-8 text-sm text-[#161412] placeholder:text-[#A8A29E] focus:outline-none"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#161412] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-5 border-t border-[#E5DFD5] pt-2 sm:border-t-0 sm:pt-0">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#92400E] hover:text-[#161412] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>Xóa bộ lọc</span>
              </button>
            )}

            <div className="relative sm:border-l sm:border-[#E5DFD5] sm:pl-5">
              <select
                aria-label="Sắp xếp theo giá"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full bg-transparent py-2 pr-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#161412] focus:outline-none cursor-pointer"
              >
                <option value="newest">Sắp xếp: Mới nhất</option>
                <option value="price_asc">Giá: Tăng dần</option>
                <option value="price_desc">Giá: Giảm dần</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && <ProductsSkeleton />}

        {/* Error State */}
        {error && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-rose-200 bg-rose-50/80 p-6 text-rose-900 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold">Không thể tải danh sách sản phẩm</p>
              <p className="mt-1 text-sm text-rose-700">{error}</p>
            </div>
            <button
              type="button"
              onClick={loadProducts}
              className="inline-flex shrink-0 items-center gap-2 bg-[#161412] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] hover:bg-[#92400E] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Thử lại</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="mt-10 border border-dashed border-[#D6CFC4] bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#E5DFD5] bg-[#FAF8F5] text-[#78716C]">
              <PackageX className="h-5 w-5" />
            </div>
            <p className="font-display mt-5 text-2xl font-normal text-[#161412]">
              Không tìm thấy thiết kế phù hợp
            </p>
            <p className="mt-2 text-sm text-[#57534E]">
              Hãy thử từ khóa ngắn gọn hơn (ví dụ: blazer, linen, sơ mi) hoặc đặt lại bộ lọc danh
              mục.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 bg-[#161412] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#92400E] cursor-pointer"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        )}

        {/* Airy Editorial Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F5]">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <div className="h-24 w-full animate-pulse bg-[#EFECE6]" />
            <div className="mt-6 h-12 animate-pulse bg-[#F3EFE9]" />
            <ProductsSkeleton />
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
