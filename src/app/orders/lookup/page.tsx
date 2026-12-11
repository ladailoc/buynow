'use client';

import Link from 'next/link';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Loader2,
  MapPin,
  Package,
  PackageCheck,
  QrCode,
  Search,
  ShieldCheck,
  Truck,
  User,
  X,
  XCircle,
} from 'lucide-react';
import { fetchOrder, formatVnd, getOrderStatusLabel, getPaymentStatusLabel } from '@/lib/api';
import type { OrderDetail, OrderStatus, PaymentStatus } from '@/types';

const ORDER_STEPS: Array<{ key: OrderStatus; label: string; icon: typeof Package }> = [
  { key: 'PENDING_CONFIRMATION', label: 'Chờ xác nhận', icon: Clock },
  { key: 'CONFIRMED', label: 'Đã xác nhận', icon: CheckCircle2 },
  { key: 'PROCESSING', label: 'Chuẩn bị hàng', icon: Package },
  { key: 'SHIPPING', label: 'Đang giao', icon: Truck },
  { key: 'COMPLETED', label: 'Hoàn thành', icon: PackageCheck },
];

const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  {
    title: string;
    description: string;
    containerClass: string;
    icon: typeof Clock;
    iconClass: string;
  }
> = {
  PENDING: {
    title: 'Chờ thanh toán (PENDING)',
    description:
      'Đơn hàng đang chờ giao dịch chuyển khoản QR được xác minh hợp lệ từ máy chủ.',
    containerClass: 'border-amber-200 bg-amber-50/80 text-amber-950',
    icon: Clock,
    iconClass: 'text-[#B45309]',
  },
  PAID: {
    title: 'Đã thanh toán (PAID)',
    description: 'Giao dịch đã được đối chiếu chính xác số tiền và xác nhận thành công.',
    containerClass: 'border-emerald-200 bg-emerald-50/80 text-emerald-950',
    icon: CheckCircle2,
    iconClass: 'text-emerald-600',
  },
  FAILED: {
    title: 'Thanh toán thất bại (FAILED)',
    description: 'Giao dịch không hợp lệ, bị hủy hoặc không khớp số tiền yêu cầu.',
    containerClass: 'border-rose-200 bg-rose-50/80 text-rose-950',
    icon: XCircle,
    iconClass: 'text-rose-600',
  },
  EXPIRED: {
    title: 'Hết hạn thanh toán (EXPIRED)',
    description: 'Phiên thanh toán QR đã quá thời gian hiệu lực.',
    containerClass: 'border-orange-200 bg-orange-50/80 text-orange-950',
    icon: AlertCircle,
    iconClass: 'text-orange-600',
  },
  UNPAID: {
    title: 'Chưa thanh toán (UNPAID — COD)',
    description: 'Khách hàng thanh toán tiền mặt khi nhận hàng từ đơn vị vận chuyển.',
    containerClass: 'border-[#E7E2DA] bg-[#FAF8F5] text-[#1C1917]',
    icon: Banknote,
    iconClass: 'text-[#57534E]',
  },
};

function LookupContent() {
  const sp = useSearchParams();
  const initialCode = sp.get('code') || '';
  const [code, setCode] = useState(initialCode);
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const searchOrder = useCallback(async (targetCode: string) => {
    const clean = targetCode.trim();
    if (!clean) return;
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const data = await fetchOrder(clean);
      setOrder(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tìm thấy đơn hàng.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      searchOrder(initialCode);
    }
  }, [initialCode, searchOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchOrder(code);
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const currentStepIdx = order
    ? ORDER_STEPS.findIndex((s) => s.key === order.orderStatus)
    : -1;
  const paymentMeta = order ? PAYMENT_STATUS_META[order.paymentStatus] : null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-14 text-[#1C1917]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {/* Search Card */}
        <div className="rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            Theo dõi đơn hàng không cần đăng nhập
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
            Tra cứu đơn hàng
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
            Nhập mã đơn hàng duy nhất (định dạng ví dụ:{' '}
            <code className="rounded bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#1C1917] ring-1 ring-[#E7E2DA]">
              BN-20261212-XXXXXX
            </code>
            ) để kiểm tra tiến độ xử lý và trạng thái thanh toán.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Nhập mã đơn hàng (VD: BN-20261212-XXXXXX)..."
                aria-label="Mã đơn hàng"
                className="w-full rounded-xl border border-[#D6CFC4] bg-[#FAF8F5] py-3 pl-10 pr-9 font-mono text-sm text-[#1C1917] placeholder:font-sans placeholder:text-[#A8A29E] transition focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/15"
              />
              {code && (
                <button
                  type="button"
                  onClick={() => {
                    setCode('');
                    setError(null);
                  }}
                  aria-label="Xóa mã đơn hàng"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#78716C] hover:bg-[#EFECE6] hover:text-[#1C1917] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1C1917] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309] disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Đang tìm...</span>
                </>
              ) : (
                <span>Tra cứu ngay</span>
              )}
            </button>
          </form>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="mt-6 space-y-5 rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
            <div className="h-12 w-64 animate-pulse rounded-xl bg-[#EFECE6]" />
            <div className="h-24 animate-pulse rounded-2xl bg-[#F5F3EF]" />
            <div className="h-32 animate-pulse rounded-2xl bg-[#F5F3EF]" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800 shadow-sm">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <p className="font-bold">Không thể tra cứu đơn hàng</p>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Initial Empty Guide */}
        {!loading && !error && !order && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2.5">
                <PackageCheck className="h-5 w-5 text-[#B45309]" />
                <h2 className="font-display text-base font-semibold text-[#1C1917]">
                  Tiến trình đơn hàng tách biệt
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                Theo dõi đầy đủ các mốc từ Chờ xác nhận, Đã xác nhận, Chuẩn bị hàng, Đang giao đến
                Hoàn thành.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <h2 className="font-display text-base font-semibold text-[#1C1917]">
                  Đối chiếu thanh toán minh bạch
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                Hiển thị rõ từng trạng thái thanh toán: PENDING, PAID, FAILED, EXPIRED và UNPAID
                (COD).
              </p>
            </div>
          </div>
        )}

        {/* Full Order & Payment Timeline Card */}
        {order && (
          <div className="mt-6 overflow-hidden rounded-3xl border border-[#E7E2DA] bg-white shadow-sm">
            {/* Header */}
            <div className="border-b border-[#E7E2DA] bg-[#FAF8F5] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                    Mã đơn hàng
                  </p>
                  <div className="mt-1 flex items-center gap-2.5 whitespace-nowrap">
                    <h2 className="font-mono text-xl font-extrabold text-[#1C1917] sm:text-2xl">
                      {order.orderCode}
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleCopy(order.orderCode)}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#E7E2DA] bg-white px-2.5 py-1 text-xs font-semibold text-[#44403C] hover:border-[#B45309]/50 hover:text-[#B45309] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#78716C]" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>
                  {order.createdAt && (
                    <p className="mt-1 text-xs text-[#78716C]">
                      Ngày đặt: {new Date(order.createdAt).toLocaleString('vi-VN')}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      getOrderStatusLabel(order.orderStatus).color
                    }`}
                  >
                    Đơn: {getOrderStatusLabel(order.orderStatus).label}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      getPaymentStatusLabel(order.paymentStatus).color
                    }`}
                  >
                    TT: {getPaymentStatusLabel(order.paymentStatus).label}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-6">
              {/* Order Processing Timeline */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  Tiến trình xử lý đơn hàng
                </h3>

                {order.orderStatus === 'CANCELLED' ? (
                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    <div>
                      <p className="font-bold">Đơn hàng đã bị hủy (CANCELLED)</p>
                      <p className="text-xs text-rose-700">
                        Đơn hàng này không còn tiếp tục quy trình giao nhận.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-5">
                    {ORDER_STEPS.map((step, idx) => {
                      const Icon = step.icon;
                      const done = currentStepIdx >= idx;
                      const active = currentStepIdx === idx;
                      return (
                        <div
                          key={step.key}
                          className={`flex items-center gap-2.5 rounded-xl border p-3 sm:flex-col sm:items-start sm:gap-2 ${
                            active
                              ? 'border-[#B45309] bg-amber-50/75 shadow-2xs'
                              : done
                                ? 'border-emerald-200 bg-emerald-50/55'
                                : 'border-[#E7E2DA] bg-[#FAF8F5] opacity-65'
                          }`}
                        >
                          <div
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                              active
                                ? 'bg-[#B45309] text-white'
                                : done
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#E7E2DA] text-[#78716C]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                          <span
                            className={`text-xs font-semibold ${
                              active
                                ? 'text-[#92400E]'
                                : done
                                  ? 'text-emerald-900'
                                  : 'text-[#78716C]'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Payment Status Timeline / Card */}
              {paymentMeta && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                    Trạng thái thanh toán ({order.paymentMethod})
                  </h3>

                  {(() => {
                    const PayIcon = paymentMeta.icon;
                    return (
                      <div
                        className={`mt-3 rounded-2xl border p-4 sm:p-5 ${paymentMeta.containerClass}`}
                      >
                        <div className="flex items-start gap-3">
                          <PayIcon className={`mt-0.5 h-5 w-5 shrink-0 ${paymentMeta.iconClass}`} />
                          <div className="flex-1 space-y-1.5 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="font-bold">{paymentMeta.title}</p>
                              <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[11px] font-bold">
                                {order.paymentStatus}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed opacity-90">
                              {paymentMeta.description}
                            </p>

                            {order.payment?.transactionId && (
                              <p className="text-xs">
                                Mã giao dịch:{' '}
                                <span className="font-mono font-bold">
                                  {order.payment.transactionId}
                                </span>
                              </p>
                            )}

                            {order.paymentStatus === 'PAID' && order.payment?.verifiedAt && (
                              <p className="text-xs">
                                Xác nhận lúc:{' '}
                                <strong>
                                  {new Date(order.payment.verifiedAt).toLocaleString('vi-VN')}
                                </strong>{' '}
                                • Số tiền:{' '}
                                <strong className="tabular-nums">
                                  {formatVnd(order.payment.paidAmount ?? order.totalAmount)}
                                </strong>
                              </p>
                            )}

                            {order.payment?.failureReason && (
                              <p className="text-xs font-semibold text-rose-700">
                                Lý do chi tiết: {order.payment.failureReason}
                              </p>
                            )}

                            {(order.paymentStatus === 'PENDING' ||
                              order.paymentStatus === 'EXPIRED') &&
                              order.payment?.expiresAt && (
                                <p className="text-xs">
                                  Hạn phiên QR:{' '}
                                  <strong>
                                    {new Date(order.payment.expiresAt).toLocaleString('vi-VN')}
                                  </strong>
                                </p>
                              )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Customer Info Grid */}
              <div className="grid gap-4 rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-5 text-sm sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#78716C]">
                    <User className="h-3.5 w-3.5 text-[#B45309]" />
                    <span>Khách hàng</span>
                  </p>
                  <p className="font-bold text-[#1C1917]">
                    {order.customerName} ({order.customerPhone})
                  </p>
                  <p className="text-xs text-[#57534E]">{order.customerEmail}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#78716C]">
                    <MapPin className="h-3.5 w-3.5 text-[#B45309]" />
                    <span>Địa chỉ giao hàng</span>
                  </p>
                  <p className="font-medium text-[#1C1917]">{order.shippingAddress}</p>
                  <p className="flex items-center gap-1.5 text-xs text-[#57534E]">
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>Phương thức: {order.paymentMethod}</span>
                  </p>
                </div>
              </div>

              {/* Itemized List */}
              <div>
                <h3 className="font-display text-base font-semibold text-[#1C1917]">
                  Sản phẩm trong đơn
                </h3>
                <ul className="mt-2.5 divide-y divide-[#F5F3EF] rounded-2xl border border-[#E7E2DA] text-sm">
                  {order.items.map((it, i) => (
                    <li key={i} className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <span className="text-[#44403C]">
                        <strong className="text-[#1C1917]">
                          {it.product_name || it.productName}
                        </strong>{' '}
                        × {it.quantity}
                      </span>
                      <span className="font-bold text-[#1C1917] tabular-nums">
                        {formatVnd(Number(it.line_total ?? it.lineTotal ?? 0))}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] px-4 py-4">
                  <span className="font-bold text-[#1C1917]">Tổng cộng</span>
                  <span className="text-xl font-extrabold text-[#B45309] tabular-nums">
                    {formatVnd(order.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Quick Action Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#F5F3EF] pt-4">
                {order.paymentMethod === 'BANK_QR' && order.paymentStatus !== 'PAID' && (
                  <Link
                    href={`/payment/${encodeURIComponent(order.orderCode)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#92400E]"
                  >
                    <QrCode className="h-4 w-4" />
                    <span>Mở trang thanh toán QR</span>
                  </Link>
                )}

                <Link
                  href={`/orders/${encodeURIComponent(order.orderCode)}/result`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D6CFC4] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1917] shadow-xs transition hover:bg-[#FAF8F5]"
                >
                  <span>Xem trang kết quả đơn hàng</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function OrderLookupPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF8F5]">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
            <div className="h-44 animate-pulse rounded-3xl border border-[#E7E2DA] bg-white shadow-sm" />
          </div>
        </div>
      }
    >
      <LookupContent />
    </Suspense>
  );
}
