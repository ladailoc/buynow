'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  User,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { createOrder, formatVnd } from '@/lib/api';
import type { PaymentMethod } from '@/types';

type FieldErrors = Partial<
  Record<'customerName' | 'customerPhone' | 'customerEmail' | 'shippingAddress', string>
>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, totalQuantity, hydrated, clearCart } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#FAF8F5]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="h-14 w-full animate-pulse rounded-2xl border border-[#E7E2DA] bg-white" />
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="h-96 animate-pulse rounded-2xl border border-[#E7E2DA] bg-white shadow-sm lg:col-span-8" />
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
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] text-[#78716C]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h1 className="font-display mt-4 text-2xl font-semibold text-[#1C1917] sm:text-3xl">
              Chưa có sản phẩm trong giỏ hàng
            </h1>
            <p className="mt-2 text-sm text-[#57534E]">
              Vui lòng chọn ít nhất một thiết kế trước khi điền thông tin đặt hàng.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309]"
            >
              <span>Chọn sản phẩm</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const validateFields = (): boolean => {
    const next: FieldErrors = {};
    if (customerName.trim().length < 2) {
      next.customerName = 'Vui lòng nhập họ tên người nhận hợp lệ (tối thiểu 2 ký tự).';
    }
    if (!/^[0-9+\-\s]{9,15}$/.test(customerPhone.trim())) {
      next.customerPhone = 'Số điện thoại không hợp lệ (9–15 chữ số).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      next.customerEmail = 'Địa chỉ email không hợp lệ.';
    }
    if (shippingAddress.trim().length < 5) {
      next.shippingAddress = 'Vui lòng nhập địa chỉ giao hàng đầy đủ.';
    }
    setFieldErrors(next);
    const firstMsg = Object.values(next)[0] || null;
    setError(firstMsg);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateFields()) return;

    setSubmitting(true);
    try {
      const order = await createOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        shippingAddress: shippingAddress.trim(),
        note: note.trim(),
        paymentMethod,
        items: items.map((it) => ({ productId: it.product.id, quantity: it.quantity })),
      });
      clearCart();
      if (paymentMethod === 'BANK_QR') {
        router.push(`/payment/${encodeURIComponent(order.orderCode)}`);
      } else {
        router.push(`/orders/${encodeURIComponent(order.orderCode)}/result`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đặt hàng thất bại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-14 text-[#1C1917]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* 2-Step Progress Indicator */}
        <div className="rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-sm sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Link
                href="/cart"
                className="flex items-center gap-2.5 text-sm font-semibold text-emerald-700 hover:underline"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-4 w-4" />
                </span>
                <span>1. Giỏ hàng ({totalQuantity})</span>
              </Link>

              <div className="h-px w-8 bg-[#E7E2DA] sm:w-12" />

              <div className="flex items-center gap-2.5 text-sm font-bold text-[#1C1917]">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#B45309] text-xs font-bold text-white">
                  2
                </span>
                <span>2. Thông tin &amp; Thanh toán</span>
              </div>
            </div>

            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#1C1917]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Chỉnh sửa giỏ hàng</span>
            </Link>
          </div>
        </div>

        <div className="mt-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            Bước 2 / 2 • Hoàn tất đơn hàng
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
            Đặt hàng (Không cần đăng nhập)
          </h1>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Giá sản phẩm và tổng tiền được hệ thống kiểm tra trực tiếp từ máy chủ khi tạo đơn.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Grouped Form */}
          <div className="space-y-6 lg:col-span-8">
            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm font-medium text-rose-800 shadow-xs"
              >
                {error}
              </div>
            )}

            {/* Group 1: Contact Information */}
            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
              <div className="border-b border-[#F5F3EF] pb-3.5">
                <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                  1. Thông tin liên hệ
                </h2>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  Dùng để giao hàng và gửi mã đơn hàng tra cứu.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#44403C]">Họ và tên *</label>
                  <div className="relative mt-1.5">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
                    <input
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (fieldErrors.customerName) {
                          setFieldErrors((prev) => ({ ...prev, customerName: undefined }));
                        }
                      }}
                      placeholder="Nguyễn Văn A"
                      className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition focus:outline-none focus:ring-2 ${
                        fieldErrors.customerName
                          ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#E7E2DA] bg-[#FAF8F5]/60 focus:border-[#B45309] focus:bg-white focus:ring-[#B45309]/15'
                      }`}
                    />
                  </div>
                  {fieldErrors.customerName && (
                    <p className="mt-1 text-xs text-rose-600">{fieldErrors.customerName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#44403C]">Số điện thoại *</label>
                  <div className="relative mt-1.5">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
                    <input
                      required
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (fieldErrors.customerPhone) {
                          setFieldErrors((prev) => ({ ...prev, customerPhone: undefined }));
                        }
                      }}
                      placeholder="0901234567"
                      className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition focus:outline-none focus:ring-2 ${
                        fieldErrors.customerPhone
                          ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#E7E2DA] bg-[#FAF8F5]/60 focus:border-[#B45309] focus:bg-white focus:ring-[#B45309]/15'
                      }`}
                    />
                  </div>
                  {fieldErrors.customerPhone && (
                    <p className="mt-1 text-xs text-rose-600">{fieldErrors.customerPhone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#44403C]">
                    Email nhận thông tin *
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => {
                        setCustomerEmail(e.target.value);
                        if (fieldErrors.customerEmail) {
                          setFieldErrors((prev) => ({ ...prev, customerEmail: undefined }));
                        }
                      }}
                      placeholder="email@example.com"
                      className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition focus:outline-none focus:ring-2 ${
                        fieldErrors.customerEmail
                          ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#E7E2DA] bg-[#FAF8F5]/60 focus:border-[#B45309] focus:bg-white focus:ring-[#B45309]/15'
                      }`}
                    />
                  </div>
                  {fieldErrors.customerEmail && (
                    <p className="mt-1 text-xs text-rose-600">{fieldErrors.customerEmail}</p>
                  )}
                </div>
              </div>
            </section>

            {/* Group 2: Shipping Address & Note */}
            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
              <div className="border-b border-[#F5F3EF] pb-3.5">
                <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                  2. Địa chỉ nhận hàng
                </h2>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  Vui lòng cung cấp địa chỉ chi tiết để giao hàng chính xác.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#44403C]">
                    Địa chỉ giao hàng *
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
                    <input
                      required
                      value={shippingAddress}
                      onChange={(e) => {
                        setShippingAddress(e.target.value);
                        if (fieldErrors.shippingAddress) {
                          setFieldErrors((prev) => ({ ...prev, shippingAddress: undefined }));
                        }
                      }}
                      placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố"
                      className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm transition focus:outline-none focus:ring-2 ${
                        fieldErrors.shippingAddress
                          ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#E7E2DA] bg-[#FAF8F5]/60 focus:border-[#B45309] focus:bg-white focus:ring-[#B45309]/15'
                      }`}
                    />
                  </div>
                  {fieldErrors.shippingAddress && (
                    <p className="mt-1 text-xs text-rose-600">{fieldErrors.shippingAddress}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#44403C]">
                    Ghi chú đơn hàng (tùy chọn)
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ghi chú kích cỡ mong muốn, thời gian nhận hàng hoặc hướng dẫn giao..."
                    className="mt-1.5 w-full rounded-xl border border-[#E7E2DA] bg-[#FAF8F5]/60 px-3.5 py-2.5 text-sm transition focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/15"
                  />
                </div>
              </div>
            </section>

            {/* Group 3: Payment Method Radio Cards */}
            <section className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-sm">
              <div className="border-b border-[#F5F3EF] pb-3.5">
                <h2 className="font-display text-lg font-semibold text-[#1C1917]">
                  3. Phương thức thanh toán
                </h2>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  Trạng thái đơn hàng và trạng thái thanh toán luôn được tách biệt minh bạch.
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label
                  className={`relative flex cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 transition ${
                    paymentMethod === 'COD'
                      ? 'border-[#B45309] bg-amber-50/60 shadow-xs'
                      : 'border-[#E7E2DA] bg-white hover:border-[#D6CFC4]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'COD'}
                    onChange={() => setPaymentMethod('COD')}
                    className="sr-only"
                  />
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      paymentMethod === 'COD'
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#FAF8F5] text-[#57534E]'
                    }`}
                  >
                    <Banknote className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#1C1917]">
                        Thanh toán khi nhận hàng (COD)
                      </span>
                      {paymentMethod === 'COD' && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B45309]" />
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      Khởi tạo ở trạng thái <strong>Chưa thanh toán (UNPAID)</strong>. Thanh toán
                      trực tiếp cho đơn vị vận chuyển khi nhận hàng.
                    </p>
                  </div>
                </label>

                <label
                  className={`relative flex cursor-pointer items-start gap-3.5 rounded-2xl border-2 p-4 transition ${
                    paymentMethod === 'BANK_QR'
                      ? 'border-[#B45309] bg-amber-50/60 shadow-xs'
                      : 'border-[#E7E2DA] bg-white hover:border-[#D6CFC4]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'BANK_QR'}
                    onChange={() => setPaymentMethod('BANK_QR')}
                    className="sr-only"
                  />
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      paymentMethod === 'BANK_QR'
                        ? 'bg-[#B45309] text-white'
                        : 'bg-[#FAF8F5] text-[#57534E]'
                    }`}
                  >
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#1C1917]">
                        Chuyển khoản ngân hàng qua QR
                      </span>
                      {paymentMethod === 'BANK_QR' && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B45309]" />
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      Khởi tạo ở trạng thái <strong>Chờ thanh toán (PENDING)</strong>, chỉ chuyển
                      sang PAID sau khi đối chiếu giao dịch hợp lệ.
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">
              Đơn hàng ({items.length} mặt hàng)
            </h2>

            <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto border-b border-[#F5F3EF] pb-4 pr-1 text-sm">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-12 w-14 shrink-0 rounded-lg border border-[#E7E2DA] bg-[#F5F3EF] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-[#1C1917]">{product.name}</p>
                    <p className="text-xs text-[#57534E] tabular-nums">
                      SL: {quantity} × {formatVnd(product.price)}
                    </p>
                  </div>
                  <span className="shrink-0 font-bold text-[#1C1917] tabular-nums">
                    {formatVnd(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#57534E]">
                <span>Phương thức</span>
                <span className="font-semibold text-[#1C1917]">
                  {paymentMethod === 'BANK_QR' ? 'Chuyển khoản QR' : 'COD'}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#F5F3EF] pt-3">
                <span className="font-bold text-[#1C1917]">Tổng thanh toán</span>
                <span className="text-xl font-extrabold text-[#B45309] tabular-nums">
                  {formatVnd(totalAmount)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45309] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Đang tạo đơn hàng...</span>
                </>
              ) : (
                <>
                  <span>
                    {paymentMethod === 'BANK_QR' ? 'Đặt hàng & Mở mã QR' : 'Xác nhận đặt hàng'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-3 text-xs text-[#57534E]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Máy chủ sẽ kiểm tra tồn kho và tự tính lại tổng tiền trước khi lưu đơn hàng.
              </span>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
