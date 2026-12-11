'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { fetchCategories, fetchProducts } from '@/lib/api';
import { FashionStageShow } from '@/components/FashionStageShow';
import { ProductCard } from '@/components/ProductCard';
import type { Category, Product } from '@/types';

const FLAGSHIP_SLUGS = [
  'linen-blazer-beige',
  'wool-trench-coat',
  'oxford-shirt-white',
  'knit-polo-cream',
  'merino-sweater-charcoal',
  'khaki-chinos-sand',
] as const;

const TRUST_ITEMS = [
  {
    number: '01',
    icon: Truck,
    title: 'Đặt hàng không cần tài khoản',
    description: 'Thao tác tinh gọn trong 60 giây, nhận ngay mã đơn hàng duy nhất để theo dõi.',
  },
  {
    number: '02',
    icon: CreditCard,
    title: 'COD & Chuyển khoản QR',
    description: 'Tách biệt trạng thái đơn và thanh toán, chỉ ghi nhận PAID khi đối chiếu hợp lệ.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Giá niêm yết xác thực',
    description: 'Mọi đơn giá và tổng tiền đều được kiểm tra trực tiếp từ máy chủ khi tạo đơn.',
  },
  {
    number: '04',
    icon: PackageCheck,
    title: 'Tra cứu minh bạch 24/7',
    description: 'Theo dõi tiến trình chuẩn bị, giao hàng và thanh toán theo thời gian thực.',
  },
];

const HERO_COLLECTION_TAGS = [
  { label: '03 Dòng cốt lõi', detail: 'Outerwear • Tops • Bottoms' },
  { label: '100% Sợi tự nhiên', detail: 'Linen Pháp • Cotton • Merino' },
  { label: 'Thanh toán minh bạch', detail: 'COD & VietQR đối chiếu thực' },
];

const CATEGORY_SHOWCASE_META: Record<
  string,
  { index: string; image: string; alt: string; subtitle: string }
> = {
  outerwear: {
    index: '01',
    image: '/images/products/linen-blazer-beige.jpg',
    alt: 'Áo Blazer Linen Beige — Outerwear BuyNow Atelier',
    subtitle: 'Blazer, Trench Coat & Áo khoác cấu trúc',
  },
  tops: {
    index: '02',
    image: '/images/products/oxford-shirt-white.jpg',
    alt: 'Áo Sơ Mi Oxford Trắng — Tops BuyNow Atelier',
    subtitle: 'Sơ mi Oxford, Knit Polo & Len Merino',
  },
  bottoms: {
    index: '03',
    image: '/images/products/khaki-chinos-sand.jpg',
    alt: 'Quần Khaki Chinos Sand — Bottoms BuyNow Atelier',
    subtitle: 'Quần tây xếp ly, Chinos & Chân váy Midi',
  },
};

function getCategoryMeta(cat: Category, fallbackIndex: number) {
  const key = cat.slug.toLowerCase();
  if (CATEGORY_SHOWCASE_META[key]) return CATEGORY_SHOWCASE_META[key];
  return {
    index: String(fallbackIndex + 1).padStart(2, '0'),
    image: '/images/products/linen-blazer-beige.jpg',
    alt: cat.name,
    subtitle: 'Thiết kế tối giản chuẩn phom Atelier',
  };
}

function selectFeaturedProducts(allProducts: Product[]): Product[] {
  const bySlug = new Map(allProducts.map((p) => [p.slug, p]));
  const picked: Product[] = [];
  const usedIds = new Set<number>();

  for (const slug of FLAGSHIP_SLUGS) {
    const match = bySlug.get(slug);
    if (match && !usedIds.has(match.id)) {
      picked.push(match);
      usedIds.add(match.id);
    }
  }

  // Fallback fill with real photographic products first, avoiding SVG placeholders on Home
  if (picked.length < 6) {
    const photoProducts = allProducts.filter(
      (p) => !usedIds.has(p.id) && !p.image_url.toLowerCase().endsWith('.svg'),
    );
    for (const p of photoProducts) {
      if (picked.length >= 6) break;
      picked.push(p);
      usedIds.add(p.id);
    }
  }

  if (picked.length < 6) {
    for (const p of allProducts) {
      if (picked.length >= 6) break;
      if (!usedIds.has(p.id)) {
        picked.push(p);
        usedIds.add(p.id);
      }
    }
  }

  return picked;
}

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [cats, prods] = await Promise.all([
        fetchCategories(),
        fetchProducts({ sort: 'newest' }),
      ]);
      setCategories(cats);
      setProducts(selectFeaturedProducts(prods));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải dữ liệu.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#161412]">
      {/* Full-Bleed Editorial Hero Banner */}
      <section className="w-full bg-[#161412] text-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Left Column */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C8B9A6]">
                ATELIER COLLECTION • 2026
              </p>

              <h1 className="font-display mt-5 text-5xl font-normal tracking-tight text-[#FAF8F5] sm:text-6xl lg:leading-[1.04]">
                Nghệ thuật tối giản từ chất liệu tự nhiên
              </h1>

              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#D6CFC4] sm:text-base">
                Tuyển chọn blazer linen Pháp, sơ mi Oxford dệt mật độ cao, len Merino và quần tây
                xếp ly chuẩn phom — tinh giản mọi thao tác đặt hàng không cần tài khoản.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 bg-[#FAF8F5] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] transition hover:bg-[#E5DFD5]"
                >
                  <span>Khám phá bộ sưu tập</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/orders/lookup"
                  className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:border-white/60 hover:bg-white/5"
                >
                  <span>Tra cứu đơn hàng</span>
                </Link>
              </div>

              {/* Minimalist Hairline Specs */}
              <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
                {HERO_COLLECTION_TAGS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xs font-semibold tracking-wide text-[#FAF8F5]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[11px] text-[#A8A29E]">{stat.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Studio Showcase — Cleanly Framed Without Double Nested Borders */}
            <div className="lg:col-span-6">
              <FashionStageShow />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Hairline Category Grid (3 Columns, Unobstructed Studio Photos) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DFD5] pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
              Danh mục tuyển chọn
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-tight text-[#161412] sm:text-4xl">
              Ba dòng trang phục cốt lõi
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border-b border-[#161412] pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] transition hover:border-[#92400E] hover:text-[#92400E]"
          >
            <span>Xem tất cả danh mục</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading && (
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-[4/3] animate-pulse bg-[#EFECE6]" />
                <div className="space-y-2.5 border-t border-[#E5DFD5] pt-4">
                  <div className="h-3 w-24 animate-pulse bg-[#EFECE6]" />
                  <div className="h-6 w-1/2 animate-pulse bg-[#EFECE6]" />
                  <div className="h-4 w-5/6 animate-pulse bg-[#F3EFE9]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border border-rose-200 bg-rose-50/80 p-5 text-sm text-rose-900 sm:flex-row sm:items-center">
            <span>{error}</span>
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 bg-[#161412] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] hover:bg-[#92400E] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Thử lại</span>
            </button>
          </div>
        )}

        {!loading && !error && categories.length > 0 && (
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {categories.map((cat, idx) => {
              const meta = getCategoryMeta(cat, idx);
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="group flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3EFE9]">
                    <img
                      src={meta.image}
                      alt={meta.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between border-t border-[#E5DFD5] pt-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#78716C]">
                        <span>
                          {meta.index} / {cat.slug}
                        </span>
                        <span className="tabular-nums font-medium text-[#161412]">
                          {cat.product_count ?? 0} thiết kế
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl font-normal tracking-tight text-[#161412] transition-colors group-hover:text-[#92400E]">
                          {cat.name}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78716C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#92400E]" />
                      </div>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] line-clamp-2">
                        {cat.description || meta.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E5DFD5] pt-3 text-xs font-medium text-[#161412] group-hover:text-[#92400E]">
                      <span>{meta.subtitle}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured 6 Flagship Studio-Photo Products Grid */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DFD5] pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
              Tuyển chọn theo mùa
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-tight text-[#161412] sm:text-4xl">
              Thiết kế tiêu biểu
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border-b border-[#161412] pb-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] transition hover:border-[#92400E] hover:text-[#92400E]"
          >
            <span>Xem toàn bộ bộ sưu tập</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
        ) : !error && products.length === 0 ? (
          <div className="mt-8 border border-dashed border-[#D6CFC4] bg-white p-12 text-center">
            <p className="font-display text-2xl font-normal text-[#161412]">
              Chưa có sản phẩm nào được hiển thị.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center gap-2 bg-[#161412] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] hover:bg-[#92400E]"
            >
              Đi tới trang sản phẩm
            </Link>
          </div>
        ) : !error ? (
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : null}
      </section>

      {/* Asymmetric Editorial Lookbook Feature — Thu–Đông 2026 */}
      <section className="border-y border-[#E5DFD5] bg-[#F3EFE9]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
                  Editorial Lookbook • Thu–Đông 2026
                </p>

                <h2 className="font-display mt-4 text-4xl font-normal tracking-tight text-[#161412] sm:text-5xl lg:leading-[1.08]">
                  Bộ Sưu Tập Thu–Đông 2026
                </h2>

                <p className="mt-5 text-[15px] leading-relaxed text-[#57534E]">
                  Sự giao thoa giữa cấu trúc may đo sắc nét và lớp len Merino ấm áp. Phối lớp tinh
                  tế từ áo khoác dáng dài đến knitwear gam màu trung tính trầm ấm.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[#E5DFD5] pt-6 sm:flex-row sm:flex-wrap">
                <Link
                  href="/products?category=outerwear"
                  className="inline-flex items-center justify-center gap-2 bg-[#161412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#92400E]"
                >
                  <span>Áo khoác Thu–Đông</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/products?category=tops"
                  className="inline-flex items-center justify-center gap-2 border border-[#161412]/30 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] transition hover:border-[#161412] hover:bg-white/60"
                >
                  <span>Len &amp; Sơ mi nền tảng</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <Link
                href="/products?category=outerwear"
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5]">
                  <img
                    src="/images/products/wool-trench-coat.jpg"
                    alt="Wool Trench Coat — Bộ Sưu Tập Thu–Đông 2026"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3.5 flex items-end justify-between border-t border-[#E5DFD5] pt-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#92400E]">
                      01 / Outerwear
                    </p>
                    <p className="font-display mt-1 text-xl font-normal text-[#161412] group-hover:text-[#92400E]">
                      Wool Trench &amp; Coat
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#78716C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#92400E]" />
                </div>
              </Link>

              <Link
                href="/products?category=tops"
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5]">
                  <img
                    src="/images/products/merino-sweater-charcoal.jpg"
                    alt="Merino Sweater Charcoal — Bộ Sưu Tập Thu–Đông 2026"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3.5 flex items-end justify-between border-t border-[#E5DFD5] pt-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#92400E]">
                      02 / Tops &amp; Knitwear
                    </p>
                    <p className="font-display mt-1 text-xl font-normal text-[#161412] group-hover:text-[#92400E]">
                      Merino &amp; Tailored Shirts
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#78716C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#92400E]" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Minimalist Atelier Guarantees Strip (Hairline Rules Only) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
              Cam kết Atelier
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-tight text-[#161412]">
              Chuẩn mực phục vụ tại BuyNow
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.16em] text-[#78716C]">
            Direct-to-Wardrobe Standard
          </span>
        </div>

        <div className="grid border-y border-[#E5DFD5] divide-y divide-[#E5DFD5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between py-7 sm:px-6 first:sm:pl-0 last:lg:pr-0"
              >
                <div className="flex items-center justify-between text-[#78716C]">
                  <span className="font-mono text-xs tracking-widest">{item.number}</span>
                  <Icon className="h-4 w-4 text-[#92400E]" />
                </div>
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-[#161412]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Architectural Bottom Editorial CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 bg-[#161412] px-6 py-10 text-[#FAF8F5] sm:px-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C8B9A6]">
              BuyNow Atelier • Trải nghiệm minh bạch
            </p>
            <h2 className="font-display mt-2 text-2xl font-normal tracking-tight sm:text-3xl">
              Đã đặt đơn hoặc muốn tìm hiểu quy trình đối chiếu?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#D6CFC4]">
              Tra cứu ngay bằng mã đơn hàng duy nhất hoặc khám phá câu chuyện chất liệu và quy
              trình xác thực của BuyNow Atelier.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/orders/lookup"
              className="bg-[#FAF8F5] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] transition hover:bg-[#E5DFD5]"
            >
              Tra cứu đơn hàng
            </Link>
            <Link
              href="/about"
              className="border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:border-white/60 hover:bg-white/5"
            >
              Về BuyNow Atelier
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
