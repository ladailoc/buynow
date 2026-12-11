'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  Droplets,
  Feather,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { fetchProductDetail, formatVnd } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types';

const PRODUCT_HIGHLIGHTS = [
  {
    icon: Feather,
    title: 'Chất liệu tuyển chọn',
    detail: 'Vải sợi tự nhiên thoáng nhẹ, giữ phom ổn định và thân thiện làn da.',
  },
  {
    icon: RotateCcw,
    title: 'Đổi size trong 7 ngày',
    detail: 'Hỗ trợ đổi kích cỡ linh hoạt nếu trang phục còn nguyên tem mác.',
  },
  {
    icon: Truck,
    title: 'Giao hàng toàn quốc',
    detail: 'Đặt hàng không cần đăng nhập, nhận mã đơn theo dõi 24/7.',
  },
  {
    icon: ShieldCheck,
    title: 'Giá niêm yết từ máy chủ',
    detail: 'Đơn giá và tồn kho được kiểm tra trực tiếp khi xác nhận đơn hàng.',
  },
];

type AtelierTab = 'size-guide' | 'care';
type ReferenceSize = 'S' | 'M' | 'L' | 'XL';

const SIZE_SPECS: Record<
  ReferenceSize,
  { height: string; weight: string; chest: string; waist: string; shoulder: string }
> = {
  S: { height: '158 – 166 cm', weight: '50 – 58 kg', chest: '88 – 92 cm', waist: '72 – 76 cm', shoulder: '43 cm' },
  M: { height: '166 – 173 cm', weight: '58 – 66 kg', chest: '93 – 97 cm', waist: '77 – 81 cm', shoulder: '45 cm' },
  L: { height: '173 – 179 cm', weight: '66 – 74 kg', chest: '98 – 102 cm', waist: '82 – 86 cm', shoulder: '47 cm' },
  XL: { height: '179 – 185 cm', weight: '74 – 84 kg', chest: '103 – 108 cm', waist: '87 – 92 cm', shoulder: '49 cm' },
};

function getCareContent(categorySlug: string) {
  const s = categorySlug.toLowerCase();
  if (s === 'outerwear') {
    return {
      fabric: 'Linen Pháp / Wool pha dệt mật độ cao, lót thoáng khí chống nhăn nhẹ.',
      care: [
        'Giặt khô hoặc giặt tay nhẹ bằng nước lạnh dưới 30°C.',
        'Treo trên móc gỗ bản rộng để giữ nguyên cấu trúc cầu vai.',
        'Ủi hơi nước ở nhiệt độ trung bình, tránh ép trực tiếp bề mặt vải.',
      ],
    };
  }
  if (s === 'bottoms') {
    return {
      fabric: 'Cotton Twill / Linen pha co giãn nhẹ, đứng phom và bền màu.',
      care: [
        'Giặt máy chế độ nhẹ trong túi giặt, lộn trái sản phẩm.',
        'Phơi nơi thoáng gió, tránh ánh nắng gắt trực tiếp.',
        'Ủi nhẹ theo nếp ly quần để duy trì phom dáng thanh lịch.',
      ],
    };
  }
  return {
    fabric: '100% Cotton Oxford / Merino mịn nhẹ, thấm hút tốt cho khí hậu nhiệt đới.',
    care: [
      'Giặt nước lạnh cùng sản phẩm đồng màu, không dùng chất tẩy mạnh.',
      'Phơi ngang trên bề mặt phẳng đối với áo len hoặc knitwear.',
      'Ủi nhiệt độ vừa phải khi vải còn hơi ẩm nhẹ.',
    ],
  };
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug || '';
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AtelierTab>('size-guide');
  const [refSize, setRefSize] = useState<ReferenceSize>('M');
  const [justAdded, setJustAdded] = useState(false);

  const loadProduct = useCallback(async () => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    try {
      const p = await fetchProductDetail(slug);
      setProduct(p);
      setQuantity(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tải được sản phẩm.');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1400);
    return () => clearTimeout(t);
  }, [justAdded]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="h-4 w-72 animate-pulse bg-[#EFECE6]" />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="aspect-[4/3] animate-pulse bg-[#F5F3EF] lg:col-span-6" />
            <div className="space-y-5 lg:col-span-6">
              <div className="h-4 w-32 animate-pulse bg-[#EFECE6]" />
              <div className="h-12 w-4/5 animate-pulse bg-[#EFECE6]" />
              <div className="h-8 w-40 animate-pulse bg-[#EFECE6]" />
              <div className="h-24 w-full animate-pulse bg-[#F3EFE9]" />
              <div className="h-40 w-full animate-pulse bg-[#F3EFE9]" />
              <div className="h-12 w-full animate-pulse bg-[#EFECE6]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <div className="border border-rose-200 bg-white p-10 text-center">
            <p className="font-display text-2xl font-normal text-rose-800">
              {error || 'Không tìm thấy sản phẩm.'}
            </p>
            <p className="mt-2 text-sm text-[#57534E]">
              Thiết kế có thể đã thay đổi đường dẫn hoặc kết nối máy chủ đang gián đoạn.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={loadProduct}
                className="inline-flex items-center gap-2 border border-[#D6CFC4] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] hover:border-[#161412] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Thử lại</span>
              </button>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#161412] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] hover:bg-[#92400E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Quay lại bộ sưu tập</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inStock = product.status === 'IN_STOCK';
  const maxQty = inStock ? Math.min(99, Math.max(1, product.stock_qty || 99)) : 1;
  const careInfo = getCareContent(product.category_slug);
  const currentSpec = SIZE_SPECS[refSize];

  const handleAddToCart = () => {
    if (!inStock) return;
    addItem(product, quantity);
    setJustAdded(true);
  };

  const handleBuyNow = () => {
    if (!inStock) return;
    addItem(product, quantity);
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20 text-[#161412]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Editorial Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 border-b border-[#E5DFD5] pb-4 text-xs"
        >
          <Link href="/" className="text-[#78716C] hover:text-[#161412]">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A8A29E]" />
          <Link href="/products" className="text-[#78716C] hover:text-[#161412]">
            Bộ sưu tập
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A8A29E]" />
          <Link
            href={`/products?category=${encodeURIComponent(product.category_slug)}`}
            className="text-[#78716C] hover:text-[#92400E]"
          >
            {product.category_name}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A8A29E]" />
          <span className="font-medium text-[#161412] line-clamp-1">{product.name}</span>
        </nav>

        {/* Main Gallery + Editorial Product Specification */}
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Seamless #F5F3EF Studio Gallery Frame */}
          <div className="space-y-4 lg:col-span-6">
            <div className="bg-[#F5F3EF] p-4 sm:p-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F3EF]">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                {!inStock && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#FAF8F5]/70 backdrop-blur-[2px]">
                    <span className="bg-[#161412] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5]">
                      Tạm hết hàng
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E5DFD5] pt-3 text-[11px] uppercase tracking-[0.14em] text-[#78716C]">
                <span>BuyNow Atelier Studio Archive</span>
                <span className="font-mono tabular-nums text-[#161412]">
                  SKU-{String(product.id).padStart(4, '0')}
                </span>
              </div>
            </div>

            {/* Clean Hairline Specification Strip */}
            <div className="grid grid-cols-3 border-y border-[#E5DFD5] divide-x divide-[#E5DFD5] text-center">
              <div className="px-2 py-3.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
                  Thanh toán
                </p>
                <p className="mt-1 text-xs font-semibold text-[#161412]">COD / VietQR</p>
              </div>
              <div className="px-2 py-3.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
                  Đổi trả
                </p>
                <p className="mt-1 text-xs font-semibold text-[#161412]">Đổi size 7 ngày</p>
              </div>
              <div className="px-2 py-3.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#78716C]">
                  Mã thiết kế
                </p>
                <p className="mt-1 font-mono text-xs font-semibold tabular-nums text-[#161412]">
                  #{product.id}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Details & Purchase Actions */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/products?category=${encodeURIComponent(product.category_slug)}`}
                className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E] hover:text-[#161412]"
              >
                {product.category_name}
              </Link>

              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  inStock ? 'text-emerald-800' : 'text-rose-700'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    inStock ? 'bg-emerald-600' : 'bg-rose-600'
                  }`}
                />
                <span className="tabular-nums">
                  {inStock ? `Còn hàng (${product.stock_qty} sản phẩm)` : 'Hết hàng'}
                </span>
              </span>
            </div>

            <h1 className="font-display mt-3 text-4xl font-normal tracking-tight text-[#161412] sm:text-[2.75rem] lg:leading-[1.08]">
              {product.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-b border-[#E5DFD5] pb-5">
              <span className="text-2xl font-semibold tracking-tight text-[#161412] tabular-nums sm:text-3xl">
                {formatVnd(product.price)}
              </span>
              <span className="text-xs text-[#78716C]">Giá niêm yết đã gồm VAT</span>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[#57534E]">
              {product.description}
            </p>

            {/* Interactive Size Guide / Chất liệu & Bảo quản Tabs */}
            <div className="mt-8 border-t border-[#E5DFD5]">
              <div
                role="tablist"
                aria-label="Thông tin kích thước và bảo quản"
                className="flex gap-8 border-b border-[#E5DFD5]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'size-guide'}
                  onClick={() => setActiveTab('size-guide')}
                  className={`-mb-px inline-flex items-center gap-2 border-b-2 py-3.5 text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                    activeTab === 'size-guide'
                      ? 'border-[#161412] font-semibold text-[#161412]'
                      : 'border-transparent font-medium text-[#78716C] hover:text-[#161412]'
                  }`}
                >
                  <Ruler className="h-3.5 w-3.5 text-[#92400E]" />
                  <span>Hướng dẫn chọn size</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'care'}
                  onClick={() => setActiveTab('care')}
                  className={`-mb-px inline-flex items-center gap-2 border-b-2 py-3.5 text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                    activeTab === 'care'
                      ? 'border-[#161412] font-semibold text-[#161412]'
                      : 'border-transparent font-medium text-[#78716C] hover:text-[#161412]'
                  }`}
                >
                  <Droplets className="h-3.5 w-3.5 text-[#92400E]" />
                  <span>Chất liệu &amp; Bảo quản</span>
                </button>
              </div>

              {activeTab === 'size-guide' ? (
                <div className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#57534E]">
                      Cỡ tham chiếu số đo chuẩn Atelier:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {(['S', 'M', 'L', 'XL'] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setRefSize(sz)}
                          className={`h-8 min-w-10 border px-2.5 text-xs font-semibold transition cursor-pointer ${
                            refSize === sz
                              ? 'border-[#161412] bg-[#161412] text-[#FAF8F5]'
                              : 'border-[#D6CFC4] bg-transparent text-[#57534E] hover:border-[#161412] hover:text-[#161412]'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 border border-[#E5DFD5] bg-white divide-x divide-y divide-[#E5DFD5] sm:grid-cols-4 sm:divide-y-0">
                    <div className="p-3">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                        Chiều cao
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#161412] tabular-nums">
                        {currentSpec.height}
                      </p>
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                        Cân nặng
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#161412] tabular-nums">
                        {currentSpec.weight}
                      </p>
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                        Vòng ngực
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#161412] tabular-nums">
                        {currentSpec.chest}
                      </p>
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                        Vòng eo / Vai
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#161412] tabular-nums">
                        {currentSpec.waist} · {currentSpec.shoulder}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5 py-5 text-xs leading-relaxed text-[#57534E]">
                  <div className="flex items-start gap-2.5 border border-[#E5DFD5] bg-[#F5F3EF] p-3.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#92400E]" />
                    <div>
                      <p className="font-semibold text-[#161412]">Thành phần chất liệu</p>
                      <p className="mt-0.5">{careInfo.fabric}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 pl-1">
                    {careInfo.care.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#92400E]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Quantity Stepper & Sharp #161412 CTAs */}
            <div className="mt-2 border-t border-[#E5DFD5] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                  Số lượng đặt mua
                </span>
                <div className="inline-flex items-center border border-[#D6CFC4] bg-white">
                  <button
                    type="button"
                    disabled={!inStock || quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-3 text-[#161412] transition hover:bg-[#F3EFE9] disabled:opacity-35 cursor-pointer"
                    aria-label="Giảm số lượng"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-12 text-center text-sm font-semibold text-[#161412] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={!inStock || quantity >= maxQty}
                    onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                    className="p-3 text-[#161412] transition hover:bg-[#F3EFE9] disabled:opacity-35 cursor-pointer"
                    aria-label="Tăng số lượng"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled={!inStock}
                  onClick={handleBuyNow}
                  className={`inline-flex flex-1 items-center justify-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    inStock
                      ? 'bg-[#161412] text-[#FAF8F5] hover:bg-[#92400E] cursor-pointer'
                      : 'bg-[#E5DFD5] text-[#A8A29E] cursor-not-allowed'
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>{inStock ? 'Mua ngay' : 'Không khả dụng'}</span>
                </button>

                <button
                  type="button"
                  disabled={!inStock}
                  onClick={handleAddToCart}
                  className={`inline-flex flex-1 items-center justify-center gap-2 border px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    !inStock
                      ? 'border-[#E5DFD5] bg-[#F5F3EF] text-[#A8A29E] cursor-not-allowed'
                      : justAdded
                        ? 'border-emerald-700 bg-emerald-700 text-white cursor-pointer'
                        : 'border-[#161412] bg-transparent text-[#161412] hover:bg-[#161412] hover:text-[#FAF8F5] cursor-pointer'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Đã thêm vào giỏ</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>{inStock ? 'Thêm vào giỏ hàng' : 'Tạm hết hàng'}</span>
                    </>
                  )}
                </button>
              </div>

              {inStock && (
                <p className="mt-3.5 flex items-center gap-1.5 text-xs text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Tạm tính cho {quantity} sản phẩm:{' '}
                    <strong className="font-semibold tabular-nums">
                      {formatVnd(product.price * quantity)}
                    </strong>
                  </span>
                </p>
              )}
            </div>

            {/* Clean Hairline Service Highlights */}
            <div className="mt-8 grid border-t border-[#E5DFD5] pt-6 gap-5 sm:grid-cols-2">
              {PRODUCT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#92400E]" />
                    <div>
                      <p className="text-xs font-semibold text-[#161412]">{item.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#57534E]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
