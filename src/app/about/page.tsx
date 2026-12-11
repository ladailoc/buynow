import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  Feather,
  Lock,
  PackageSearch,
  QrCode,
  Scissors,
  ShoppingBag,
} from 'lucide-react';
import { siteConfig } from '@/config/site';

const EDITORIAL_GALLERY = [
  {
    src: '/images/products/wool-trench-coat.jpg',
    alt: 'Áo khoác dạ Wool Trench Coat — BuyNow Atelier',
    label: '01. Atelier Outerwear',
    title: 'Cấu trúc may đo sắc nét',
    href: '/products?category=outerwear',
  },
  {
    src: '/images/products/oxford-shirt-white.jpg',
    alt: 'Áo sơ mi Oxford trắng — BuyNow Atelier',
    label: '02. Natural Cotton',
    title: 'Sợi tự nhiên thoáng nhẹ',
    href: '/products?category=tops',
  },
  {
    src: '/images/products/knit-polo-cream.jpg',
    alt: 'Áo Knit Polo Cream — BuyNow Atelier',
    label: '03. Everyday Knitwear',
    title: 'Bảng màu trung tính vượt thời gian',
    href: '/products?category=tops',
  },
];

const PILLARS = [
  {
    number: '01',
    icon: Feather,
    title: 'Chất liệu tự nhiên tuyển chọn',
    description:
      'Ưu tiên vải Linen thoáng nhẹ, Cotton heavyweight và Wool pha mềm mại — thân thiện làn da, bền bỉ theo thời gian và phù hợp khí hậu Việt Nam.',
  },
  {
    number: '02',
    icon: Scissors,
    title: 'Phom dáng tối giản, chuẩn mực',
    description:
      'Tập trung 3 dòng trang phục cốt lõi: Áo khoác & Blazer, Áo sơ mi & Áo thun, Quần & Váy với đường cắt tinh tế dễ phối đồ hằng ngày.',
  },
  {
    number: '03',
    icon: Lock,
    title: 'Minh bạch thanh toán & giá niêm yết',
    description:
      'Hỗ trợ COD và chuyển khoản ngân hàng qua QR. Trạng thái đơn hàng và thanh toán được tách biệt; chỉ ghi nhận PAID khi máy chủ đối chiếu giao dịch hợp lệ.',
  },
  {
    number: '04',
    icon: CheckCircle2,
    title: 'Đặt hàng nhanh & tra cứu 24/7',
    description:
      'Không cần tạo tài khoản vẫn có thể hoàn tất đơn hàng trong vài bước và theo dõi tiến độ xử lý qua mã đơn hàng duy nhất.',
  },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    step: 'Bước 01',
    icon: ShoppingBag,
    title: 'Chọn trang phục',
    description:
      'Tìm kiếm theo tên áo, quần hoặc lọc danh mục, kiểm tra tồn kho thực tế và thêm vào giỏ hàng.',
  },
  {
    number: '02',
    step: 'Bước 02',
    icon: ClipboardList,
    title: 'Đặt hàng không cần đăng nhập',
    description:
      'Điền thông tin giao nhận, chọn COD hoặc chuyển khoản QR; máy chủ xác thực trực tiếp tổng tiền.',
  },
  {
    number: '03',
    step: 'Bước 03',
    icon: QrCode,
    title: 'Đối chiếu thanh toán',
    description:
      'Trạng thái đơn và trạng thái thanh toán tách biệt rõ ràng, chỉ chuyển sang PAID khi đối chiếu hợp lệ.',
  },
  {
    number: '04',
    step: 'Bước 04',
    icon: PackageSearch,
    title: 'Theo dõi mã đơn',
    description:
      'Sử dụng mã đơn hàng BN-... để kiểm tra tiến độ chuẩn bị, giao hàng và thanh toán mọi lúc.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-20 text-[#161412]">
      {/* Editorial Brand Story Header */}
      <section className="border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
                Câu chuyện thương hiệu • BuyNow Atelier
              </p>

              <h1 className="font-display mt-4 text-4xl font-normal tracking-tight text-[#161412] sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                Thời trang tối giản từ chất liệu tự nhiên tại {siteConfig.brandName}
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-xs uppercase tracking-[0.16em] text-[#78716C]">
                Est. Atelier Archive • 2026
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 border-t border-[#E5DFD5] pt-8 lg:grid-cols-12 lg:items-center">
            <p className="text-[15px] leading-relaxed text-[#57534E] sm:text-base lg:col-span-7">
              {siteConfig.brandName} theo đuổi tủ đồ tinh gọn với các thiết kế áo khoác blazer, sơ mi
              linen, áo thun cotton và quần tây xếp ly chuẩn phom. Mỗi sản phẩm được hoàn thiện từ
              chất liệu tự nhiên thoáng nhẹ, kết hợp quy trình đặt hàng trực tuyến minh bạch về giá
              bán, tồn kho và đối chiếu thanh toán.
            </p>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#161412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F5] transition hover:bg-[#92400E]"
              >
                <span>Khám phá bộ sưu tập</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/orders/lookup"
                className="inline-flex items-center gap-2 border border-[#161412]/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161412] transition hover:border-[#161412] hover:bg-[#F3EFE9]"
              >
                <span>Tra cứu đơn hàng</span>
              </Link>
            </div>
          </div>

          {/* 3-Photo Borderless Studio Gallery Strip (Clean Photography, Caption Below) */}
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {EDITORIAL_GALLERY.map((photo) => (
              <Link
                key={photo.src}
                href={photo.href}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3EFE9]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-end justify-between gap-3 border-t border-[#E5DFD5] pt-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#92400E]">
                      {photo.label}
                    </p>
                    <p className="font-display mt-1 text-xl font-normal tracking-tight text-[#161412] group-hover:text-[#92400E]">
                      {photo.title}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#78716C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#92400E]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Hairline Pillars */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
              Giá trị cốt lõi
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal tracking-tight text-[#161412] sm:text-4xl">
              4 trụ cột trải nghiệm tại {siteConfig.brandName}
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.16em] text-[#78716C]">
            Atelier Craftsmanship • Transparent Commerce
          </span>
        </div>

        <div className="grid border-y border-[#E5DFD5] divide-y divide-[#E5DFD5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="flex flex-col justify-between py-8 sm:px-6 first:sm:pl-0 last:lg:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-[#78716C]">
                    {pillar.number}
                  </span>
                  <Icon className="h-4 w-4 text-[#92400E]" />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-normal leading-snug text-[#161412]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clean Numbered Workflow Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-20">
        <div className="bg-[#F3EFE9] px-6 py-10 sm:px-10 sm:py-12 border border-[#E5DFD5]">
          <div className="flex flex-col gap-4 border-b border-[#E5DFD5] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
                Quy trình minh bạch
              </p>
              <h2 className="font-display mt-2 text-3xl font-normal tracking-tight text-[#161412] sm:text-4xl">
                Từ lúc chọn trang phục đến khi nhận hàng
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#57534E]">
              Mọi bước đều rõ ràng, không yêu cầu đăng nhập và luôn tách biệt trạng thái đơn hàng
              với trạng thái thanh toán.
            </p>
          </div>

          <div className="grid divide-y divide-[#E5DFD5] md:grid-cols-4 md:divide-x md:divide-y-0">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between py-6 md:px-6 md:py-8 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#92400E]">
                      {item.step}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-[#161412] text-[#FAF8F5]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-[#161412]">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
