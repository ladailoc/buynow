import { siteConfig } from '@/config/site';
import type { Category, OrderDetail, OrderStatus, PaymentStatus, Product } from '@/types';

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const headers: Record<string, string> = {
    ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
    ...((init?.headers as Record<string, string>) || {}),
  };
  const res = await fetch(`${siteConfig.apiBaseUrl}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Yêu cầu thất bại (${res.status})`);
  }
  return data as T;
}

export async function fetchCategories(): Promise<Category[]> {
  const data = await requestJson<{ categories: Category[] }>('/categories');
  return data.categories;
}

export async function fetchProducts(params?: {
  q?: string;
  category?: string;
  sort?: string;
}): Promise<Product[]> {
  const sp = new URLSearchParams();
  if (params?.q) sp.set('q', params.q);
  if (params?.category) sp.set('category', params.category);
  if (params?.sort) sp.set('sort', params.sort);
  const qs = sp.toString();
  const data = await requestJson<{ products: Product[] }>(`/products${qs ? `?${qs}` : ''}`);
  return data.products;
}

export async function fetchProductDetail(slugOrId: string): Promise<Product> {
  const data = await requestJson<{ product: Product }>(`/products/${encodeURIComponent(slugOrId)}`);
  return data.product;
}

export async function createOrder(payload: {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  note?: string;
  paymentMethod: 'COD' | 'BANK_QR';
  items: Array<{ productId: number; quantity: number }>;
}): Promise<OrderDetail> {
  const data = await requestJson<{ order: OrderDetail }>('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.order;
}

export async function fetchOrder(orderCode: string): Promise<OrderDetail> {
  const data = await requestJson<{ order: OrderDetail }>(`/orders/${encodeURIComponent(orderCode)}`);
  return data.order;
}

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

export function getOrderStatusLabel(status: OrderStatus): { label: string; color: string } {
  const map: Record<OrderStatus, { label: string; color: string }> = {
    PENDING_CONFIRMATION: { label: 'Chờ xác nhận', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    CONFIRMED: { label: 'Đã xác nhận', color: 'bg-sky-100 text-sky-800 border-sky-200' },
    PROCESSING: { label: 'Đang chuẩn bị hàng', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
    SHIPPING: { label: 'Đang giao hàng', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    COMPLETED: { label: 'Hoàn thành', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    CANCELLED: { label: 'Đã hủy', color: 'bg-rose-100 text-rose-800 border-rose-200' },
  };
  return map[status] || { label: status, color: 'bg-slate-100 text-slate-800 border-slate-200' };
}

export function getPaymentStatusLabel(status: PaymentStatus): { label: string; color: string } {
  const map: Record<PaymentStatus, { label: string; color: string }> = {
    UNPAID: { label: 'Chưa thanh toán (COD)', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    PENDING: { label: 'Chờ thanh toán', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    PAID: { label: 'Đã thanh toán (PAID)', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    FAILED: { label: 'Thanh toán thất bại', color: 'bg-rose-100 text-rose-800 border-rose-200' },
    EXPIRED: { label: 'Hết hạn thanh toán', color: 'bg-orange-100 text-orange-800 border-orange-200' },
  };
  return map[status] || { label: status, color: 'bg-slate-100 text-slate-800 border-slate-200' };
}
