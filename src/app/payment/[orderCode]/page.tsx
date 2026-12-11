'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  PackageSearch,
  QrCode,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { fetchOrder, formatVnd, getOrderStatusLabel, getPaymentStatusLabel } from '@/lib/api';
import type { OrderDetail } from '@/types';

function CopyButton({
  value,
  label,
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label || `Sao chép ${value}`}
      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#E7E2DA] bg-white px-2.5 py-1 text-xs font-semibold text-[#44403C] transition hover:border-[#B45309]/50 hover:text-[#B45309] cursor-pointer"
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
  );
}

export default function PaymentPage() {
  const params = useParams<{ orderCode: string }>();
  const orderCode = params?.orderCode || '';

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (isRefresh = false) => {
      if (!orderCode) return;
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      try {
        const data = await fetchOrder(orderCode);
        setOrder(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Không tải được thông tin thanh toán.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [orderCode]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <div className="h-5 w-40 animate-pulse rounded bg-[#EFECE6]" />
          <div className="mt-5 space-y-6 rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
            <div className="flex flex-wrap justify-between gap-4 border-b border-[#F5F3EF] pb-5">
              <div className="h-10 w-52 animate-pulse rounded-xl bg-[#EFECE6]" />
              <div className="flex gap-2">
                <div className="h-8 w-36 animate-pulse rounded-full bg-[#EFECE6]" />
                <div className="h-8 w-36 animate-pulse rounded-full bg-[#EFECE6]" />
              </div>
            </div>
            <div className="h-64 animate-pulse rounded-2xl bg-[#F5F3EF]" />
            <div className="flex justify-between">
              <div className="h-10 w-48 animate-pulse rounded-xl bg-[#EFECE6]" />
              <div className="h-10 w-48 animate-pulse rounded-xl bg-[#EFECE6]" />
            </div>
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
              Vui lòng kiểm tra lại mã đơn hàng hoặc thử tải lại trạng thái.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => load(false)}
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
                <span>Tra cứu đơn hàng khác</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const orderBadge = getOrderStatusLabel(order.orderStatus);
  const payBadge = getPaymentStatusLabel(order.paymentStatus);
  const qr = order.payment?.qrPayload;
  const expectedAmount = order.payment?.expectedAmount ?? order.totalAmount;
  const isPaid = order.paymentStatus === 'PAID';

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-14 text-[#1C1917]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/orders/${encodeURIComponent(order.orderCode)}/result`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#57534E] hover:text-[#1C1917]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Chi tiết đơn hàng</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E2DA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#44403C] shadow-xs">
            <QrCode className="h-3.5 w-3.5 text-[#B45309]" />
            <span>Cổng đối chiếu thanh toán</span>
          </span>
        </div>

        {/* Crisp Payment Reconciliation Step Indicator */}
        <div className="mt-4 rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-sm sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-semibold text-emerald-700">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>1. Tạo đơn hàng</span>
            </div>
            <div className="h-px w-6 bg-[#E7E2DA] sm:w-10" />
            <div
              className={`flex items-center gap-2 font-bold ${
                isPaid ? 'text-emerald-700' : 'text-[#1C1917]'
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-[#B45309] text-white'
                }`}
              >
                {isPaid ? <Check className="h-3.5 w-3.5" /> : '2'}
              </span>
              <span>2. Đối chiếu giao dịch</span>
            </div>
            <div className="h-px w-6 bg-[#E7E2DA] sm:w-10" />
            <div
              className={`flex items-center gap-2 ${
                isPaid ? 'font-bold text-[#1C1917]' : 'font-medium text-[#78716C]'
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  isPaid
                    ? 'bg-[#B45309] text-white'
                    : 'border border-[#E7E2DA] bg-[#FAF8F5] text-[#78716C]'
                }`}
              >
                3
              </span>
              <span>3. Xác nhận PAID</span>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-3xl border border-[#E7E2DA] bg-white shadow-sm">
          {/* Separated Status Header */}
          <div className="border-b border-[#E7E2DA] bg-[#FAF8F5]/90 p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                  Thanh toán &amp; Đối chiếu
                </p>
                <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
                  Thông tin thanh toán đơn hàng
                </h1>
                <div className="mt-2.5 flex items-center gap-2.5 whitespace-nowrap">
                  <span className="font-mono text-lg font-extrabold text-[#1C1917] sm:text-xl">
                    {order.orderCode}
                  </span>
                  <CopyButton value={order.orderCode} label="Sao chép mã đơn hàng" />
                </div>
                {order.createdAt && (
                  <p className="mt-1.5 text-xs text-[#78716C]">
                    Khởi tạo lúc: {new Date(order.createdAt).toLocaleString('vi-VN')}
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-[#E7E2DA] bg-white px-4 py-3 text-left shadow-xs sm:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  Số tiền thanh toán
                </p>
                <div className="mt-1 flex items-center gap-2 whitespace-nowrap sm:justify-end">
                  <span className="text-2xl font-extrabold text-[#B45309] tabular-nums">
                    {formatVnd(expectedAmount)}
                  </span>
                  <CopyButton value={String(expectedAmount)} label="Sao chép số tiền" />
                </div>
              </div>
            </div>

            {/* Explicit separation of Order Status vs Payment Status */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-2xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  Trạng thái xử lý đơn hàng
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${orderBadge.color}`}
                  >
                    {orderBadge.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#A8A29E]">{order.orderStatus}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-2xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                  Trạng thái thanh toán ({order.paymentMethod})
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${payBadge.color}`}
                  >
                    {payBadge.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#A8A29E]">
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Body */}
          <div className="space-y-6 p-6 sm:p-8">
            {order.paymentStatus === 'PAID' && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 shadow-xs">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                <div className="space-y-1 text-sm">
                  <p className="text-base font-bold">Thanh toán đã được xác minh hợp lệ (PAID)</p>
                  <p>
                    Mã giao dịch:{' '}
                    <span className="rounded bg-white/80 px-2 py-0.5 font-mono font-semibold">
                      {order.payment?.transactionId || 'Đã đối chiếu'}
                    </span>
                  </p>
                  <p className="tabular-nums">
                    Số tiền đã nhận:{' '}
                    <strong>{formatVnd(order.payment?.paidAmount ?? order.totalAmount)}</strong>
                    {order.payment?.verifiedAt && (
                      <span className="text-emerald-700">
                        {' '}
                        • Xác nhận lúc{' '}
                        {new Date(order.payment.verifiedAt).toLocaleString('vi-VN')}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            )}

            {order.paymentStatus === 'FAILED' && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-950 shadow-xs">
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
                <div className="text-sm">
                  <p className="text-base font-bold">
                    Thanh toán thất bại hoặc không khớp số tiền (FAILED)
                  </p>
                  <p className="mt-1">
                    {order.payment?.failureReason || 'Giao dịch không hợp lệ hoặc bị từ chối.'}
                  </p>
                </div>
              </div>
            )}

            {order.paymentStatus === 'EXPIRED' && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-orange-200 bg-orange-50 p-5 text-orange-950 shadow-xs">
                <Clock className="mt-0.5 h-6 w-6 shrink-0 text-orange-600" />
                <div className="text-sm">
                  <p className="text-base font-bold">Phiên thanh toán QR đã hết hạn (EXPIRED)</p>
                  <p className="mt-1">
                    Vui lòng đặt lại đơn hàng mới hoặc liên hệ bộ phận hỗ trợ để được kiểm tra.
                  </p>
                </div>
              </div>
            )}

            {order.paymentStatus === 'UNPAID' && (
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-5 text-[#1C1917] shadow-xs">
                <Banknote className="mt-0.5 h-6 w-6 shrink-0 text-[#57534E]" />
                <div className="text-sm">
                  <p className="text-base font-bold">Đơn hàng thanh toán khi nhận hàng (COD)</p>
                  <p className="mt-1 text-[#57534E]">
                    Trạng thái thanh toán hiện tại là <strong>Chưa thanh toán (UNPAID)</strong>.
                    Bạn sẽ thanh toán trực tiếp khi đơn vị vận chuyển giao hàng.
                  </p>
                </div>
              </div>
            )}

            {/* BANK_QR PENDING Card */}
            {order.paymentMethod === 'BANK_QR' && order.paymentStatus === 'PENDING' && (
              <div className="rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5]/85 p-5 shadow-xs sm:p-6">
                {!order.providerConfigured || !qr?.configured ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3.5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
                      <div className="space-y-1.5 text-sm">
                        <p className="font-bold">
                          Chưa cấu hình nhà cung cấp thanh toán QR (trạng thái chưa xác nhận)
                        </p>
                        <p className="text-amber-900">
                          {qr?.message ||
                            'Hệ thống giữ đơn hàng ở trạng thái Chờ thanh toán (PENDING) và tuyệt đối không tự động xác nhận PAID khi chưa có giao dịch đối chiếu hợp lệ từ máy chủ.'}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E2DA] bg-white p-4 shadow-2xs">
                        <div>
                          <p className="text-xs text-[#78716C]">Số tiền cần thanh toán</p>
                          <p className="mt-0.5 text-base font-extrabold text-[#B45309] tabular-nums">
                            {formatVnd(expectedAmount)}
                          </p>
                        </div>
                        <CopyButton value={String(expectedAmount)} label="Sao chép số tiền" />
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E2DA] bg-white p-4 shadow-2xs">
                        <div className="min-w-0">
                          <p className="text-xs text-[#78716C]">Nội dung đối chiếu</p>
                          <p className="mt-0.5 truncate font-mono text-base font-extrabold text-[#1C1917]">
                            {order.orderCode}
                          </p>
                        </div>
                        <CopyButton value={order.orderCode} label="Sao chép nội dung đối chiếu" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid items-center gap-6 md:grid-cols-12">
                    <div className="flex flex-col items-center md:col-span-5">
                      {qr.qrImageUrl ? (
                        <div className="rounded-2xl border border-[#E7E2DA] bg-white p-3.5 shadow-sm">
                          <img
                            src={qr.qrImageUrl}
                            alt={`QR thanh toán ${order.orderCode}`}
                            className="h-56 w-56 rounded-xl object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex h-56 w-56 flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6CFC4] bg-white p-4 text-center text-xs text-[#57534E]">
                          <QrCode className="h-10 w-10 text-[#A8A29E]" />
                          <span className="mt-2">Vui lòng chuyển khoản theo thông tin bên cạnh</span>
                        </div>
                      )}
                      <span className="mt-3 text-xs font-medium text-[#57534E]">
                        Quét bằng ứng dụng ngân hàng hỗ trợ VietQR
                      </span>
                    </div>

                    <div className="space-y-3 md:col-span-7">
                      <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                        Thông tin chuyển khoản chính xác
                      </h2>

                      <div className="divide-y divide-[#F5F3EF] rounded-2xl border border-[#E7E2DA] bg-white text-sm shadow-2xs">
                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <span className="text-[#57534E]">Ngân hàng</span>
                          <strong className="text-[#1C1917]">{qr.bankCode}</strong>
                        </div>

                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <div>
                            <span className="block text-xs text-[#78716C]">Số tài khoản</span>
                            <strong className="font-mono text-[#1C1917]">{qr.bankAccount}</strong>
                          </div>
                          {qr.bankAccount && (
                            <CopyButton value={qr.bankAccount} label="Sao chép số tài khoản" />
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <span className="text-[#57534E]">Chủ tài khoản</span>
                          <strong className="text-[#1C1917]">{qr.accountName}</strong>
                        </div>

                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <div>
                            <span className="block text-xs text-[#78716C]">Số tiền chính xác</span>
                            <strong className="text-base text-[#B45309] tabular-nums">
                              {formatVnd(qr.amount)}
                            </strong>
                          </div>
                          <CopyButton value={String(qr.amount)} label="Sao chép số tiền" />
                        </div>

                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <div>
                            <span className="block text-xs text-[#78716C]">
                              Nội dung chuyển khoản
                            </span>
                            <strong className="font-mono text-[#1C1917]">
                              {qr.transferContent}
                            </strong>
                          </div>
                          <CopyButton
                            value={qr.transferContent}
                            label="Sao chép nội dung chuyển khoản"
                          />
                        </div>
                      </div>

                      {order.payment?.expiresAt && (
                        <p className="flex items-center gap-1.5 text-xs text-[#57534E]">
                          <Clock className="h-3.5 w-3.5 text-[#B45309]" />
                          <span>
                            Phiên QR hết hạn lúc:{' '}
                            <strong className="text-[#1C1917]">
                              {new Date(order.payment.expiresAt).toLocaleString('vi-VN')}
                            </strong>
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E7E2DA] bg-white px-4 py-3 text-xs text-[#57534E]">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                  <span>
                    Hệ thống chỉ chuyển sang trạng thái <strong>Đã thanh toán (PAID)</strong> sau
                    khi nhận xác minh giao dịch hợp lệ đúng số tiền và nội dung từ máy chủ.
                  </span>
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F3EF] pt-5">
              <button
                type="button"
                onClick={() => load(true)}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-xl border border-[#D6CFC4] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1917] shadow-xs transition hover:bg-[#FAF8F5] disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin text-[#B45309]' : ''}`} />
                <span>{refreshing ? 'Đang kiểm tra...' : 'Kiểm tra trạng thái thanh toán'}</span>
              </button>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={`/orders/lookup?code=${encodeURIComponent(order.orderCode)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition hover:bg-[#EFECE6]"
                >
                  <PackageSearch className="h-4 w-4 text-[#B45309]" />
                  <span>Tra cứu</span>
                </Link>

                <Link
                  href={`/orders/${encodeURIComponent(order.orderCode)}/result`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309]"
                >
                  <span>Xem kết quả đơn hàng</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
