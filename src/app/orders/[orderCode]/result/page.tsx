'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  MapPin,
  PackageCheck,
  PackageSearch,
  QrCode,
  RefreshCw,
  User,
  XCircle,
} from 'lucide-react';
import { fetchOrder, formatVnd, getOrderStatusLabel, getPaymentStatusLabel } from '@/lib/api';
import type { OrderDetail } from '@/types';

export default function OrderResultPage() {
  const params = useParams<{ orderCode: string }>();
  const orderCode = params?.orderCode || '';

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const loadOrder = useCallback(async () => {
    if (!orderCode) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOrder(orderCode);
      setOrder(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tải được đơn hàng.');
    } finally {
      setLoading(false);
    }
  }, [orderCode]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const handleCopyCode = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.orderCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <div className="space-y-6 rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
            <div className="h-24 animate-pulse rounded-2xl bg-[#EFECE6]" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-28 animate-pulse rounded-2xl bg-[#F5F3EF]" />
              <div className="h-28 animate-pulse rounded-2xl bg-[#F5F3EF]" />
            </div>
            <div className="h-44 animate-pulse rounded-2xl bg-[#F5F3EF]" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <div className="rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">
            <p className="font-display text-xl font-semibold text-rose-700">
              {error || 'Không tìm thấy đơn hàng.'}
            </p>
            <p className="mt-2 text-sm text-[#57534E]">
              Vui lòng kiểm tra lại mã đơn hàng hoặc tra cứu trong hệ thống.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={loadOrder}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D6CFC4] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#FAF8F5] cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Thử lại</span>
              </button>
              <Link
                href="/orders/lookup"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B45309]"
              >
                <PackageSearch className="h-4 w-4" />
                <span>Tra cứu đơn hàng</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const orderBadge = getOrderStatusLabel(order.orderStatus);
  const payBadge = getPaymentStatusLabel(order.paymentStatus);

  const isFailedOrCancelled =
    order.orderStatus === 'CANCELLED' ||
    order.paymentStatus === 'FAILED' ||
    order.paymentStatus === 'EXPIRED';
  const isWaitingQr = order.paymentMethod === 'BANK_QR' && order.paymentStatus === 'PENDING';

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-14 text-[#1C1917]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-[#E7E2DA] bg-white shadow-sm">
          {/* Status Hero Banner */}
          <div
            className={`border-b p-6 sm:p-8 ${
              isFailedOrCancelled
                ? 'border-rose-100 bg-gradient-to-r from-rose-50 via-white to-[#FAF8F5]'
                : isWaitingQr
                  ? 'border-amber-100 bg-gradient-to-r from-amber-50 via-white to-[#FAF8F5]'
                  : 'border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-[#FAF8F5]'
            }`}
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-2xs ${
                    isFailedOrCancelled
                      ? 'bg-rose-100 text-rose-600'
                      : isWaitingQr
                        ? 'bg-amber-100 text-[#B45309]'
                        : 'bg-emerald-100 text-emerald-600'
                  }`}
                >
                  {isFailedOrCancelled ? (
                    <XCircle className="h-7 w-7" />
                  ) : isWaitingQr ? (
                    <Clock className="h-7 w-7" />
                  ) : (
                    <CheckCircle2 className="h-7 w-7" />
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78716C]">
                    Kết quả đơn hàng
                  </p>
                  <h1 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                    {order.paymentStatus === 'PAID'
                      ? 'Đơn hàng đã thanh toán thành công'
                      : isWaitingQr
                        ? 'Đã tạo đơn • Chờ thanh toán QR'
                        : isFailedOrCancelled
                          ? 'Thông tin đơn hàng cần lưu ý'
                          : 'Đã ghi nhận đơn hàng thành công'}
                  </h1>
                  <p className="mt-1.5 text-sm text-[#57534E]">
                    Lưu lại mã đơn hàng duy nhất bên dưới để tra cứu trạng thái bất cứ lúc nào.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 rounded-2xl border border-[#E7E2DA] bg-white px-4 py-3 shadow-xs sm:items-end">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  Mã đơn hàng
                </span>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <strong className="font-mono text-base font-extrabold text-[#1C1917]">
                    {order.orderCode}
                  </strong>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-label="Sao chép mã đơn hàng"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#44403C] hover:border-[#B45309]/50 hover:text-[#B45309] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#78716C]" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Separated Status Badges */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <span
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${orderBadge.color}`}
              >
                Trạng thái đơn: {orderBadge.label}
              </span>
              <span
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${payBadge.color}`}
              >
                Thanh toán ({order.paymentMethod}): {payBadge.label}
              </span>
            </div>
          </div>

          {/* Order Details Body */}
          <div className="space-y-6 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-5 text-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  <User className="h-3.5 w-3.5 text-[#B45309]" />
                  <span>Thông tin người nhận</span>
                </div>
                <p className="mt-2.5 font-bold text-[#1C1917]">{order.customerName}</p>
                <p className="mt-0.5 text-[#44403C]">{order.customerPhone}</p>
                <p className="mt-0.5 text-[#78716C]">{order.customerEmail}</p>
              </div>

              <div className="rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-5 text-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  <MapPin className="h-3.5 w-3.5 text-[#B45309]" />
                  <span>Giao nhận &amp; Thanh toán</span>
                </div>
                <p className="mt-2.5 font-medium text-[#1C1917]">{order.shippingAddress}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#57534E]">
                  <CreditCard className="h-3.5 w-3.5 text-[#A8A29E]" />
                  <span>
                    Phương thức:{' '}
                    <strong>
                      {order.paymentMethod === 'BANK_QR'
                        ? 'Chuyển khoản ngân hàng (QR)'
                        : 'Thanh toán khi nhận hàng (COD)'}
                    </strong>
                  </span>
                </p>
                {order.note && (
                  <p className="mt-1 text-xs text-[#78716C]">Ghi chú: {order.note}</p>
                )}
              </div>
            </div>

            {/* Itemized Summary */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display flex items-center gap-2 text-lg font-semibold text-[#1C1917]">
                  <PackageCheck className="h-4 w-4 text-[#B45309]" />
                  <span>Chi tiết sản phẩm ({order.items.length})</span>
                </h2>
                {order.createdAt && (
                  <span className="text-xs text-[#A8A29E]">
                    {new Date(order.createdAt).toLocaleString('vi-VN')}
                  </span>
                )}
              </div>

              <div className="mt-3 overflow-hidden rounded-2xl border border-[#E7E2DA] shadow-2xs">
                <ul className="divide-y divide-[#F5F3EF] text-sm">
                  {order.items.map((it, idx) => {
                    const name = it.product_name || it.productName || `Sản phẩm #${idx + 1}`;
                    const unitPrice = Number(it.unit_price ?? it.unitPrice ?? 0);
                    const lineTotal = Number(it.line_total ?? it.lineTotal ?? 0);

                    return (
                      <li
                        key={`${name}-${idx}`}
                        className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3.5 sm:px-5"
                      >
                        <div>
                          <p className="font-semibold text-[#1C1917]">{name}</p>
                          <p className="mt-0.5 text-xs text-[#57534E] tabular-nums">
                            Số lượng: {it.quantity}
                            {unitPrice > 0 ? ` × ${formatVnd(unitPrice)}` : ''}
                          </p>
                        </div>
                        <span className="font-bold text-[#1C1917] tabular-nums">
                          {formatVnd(lineTotal)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="flex items-center justify-between border-t border-[#E7E2DA] bg-[#FAF8F5] px-4 py-4 sm:px-5">
                  <span className="text-sm font-bold text-[#1C1917]">Tổng tiền đơn hàng</span>
                  <span className="text-xl font-extrabold text-[#B45309] tabular-nums">
                    {formatVnd(order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {order.paymentMethod === 'BANK_QR' && order.paymentStatus !== 'PAID' && (
                <Link
                  href={`/payment/${encodeURIComponent(order.orderCode)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B45309] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#92400E]"
                >
                  <QrCode className="h-4 w-4" />
                  <span>Mở trang thanh toán QR</span>
                </Link>
              )}

              <Link
                href={`/orders/lookup?code=${encodeURIComponent(order.orderCode)}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D6CFC4] bg-white px-5 py-3 text-sm font-semibold text-[#1C1917] shadow-xs transition hover:bg-[#FAF8F5]"
              >
                <PackageSearch className="h-4 w-4 text-[#B45309]" />
                <span>Tra cứu trạng thái</span>
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309]"
              >
                <span>Tiếp tục mua sắm</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
