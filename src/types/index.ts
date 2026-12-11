export interface Category {
  id: number;
  slug: string;
  name: string;
  description: string;
  product_count?: number;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  image_url: string;
  price: number;
  status: 'IN_STOCK' | 'OUT_OF_STOCK';
  stock_qty: number;
  category_id: number;
  category_slug: string;
  category_name: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = 'COD' | 'BANK_QR';
export type OrderStatus =
  | 'PENDING_CONFIRMATION'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPING'
  | 'COMPLETED'
  | 'CANCELLED';
export type PaymentStatus = 'UNPAID' | 'PENDING' | 'PAID' | 'FAILED' | 'EXPIRED';

export interface QrPayload {
  configured: boolean;
  provider: string;
  bankCode?: string;
  bankAccount?: string;
  accountName?: string;
  amount: number;
  transferContent: string;
  qrImageUrl?: string;
  message?: string;
}

export interface OrderItemDetail {
  product_id?: number;
  productId?: number;
  product_name?: string;
  productName?: string;
  unit_price?: number;
  unitPrice?: number;
  quantity: number;
  line_total?: number;
  lineTotal?: number;
}

export interface OrderDetail {
  id: number;
  orderCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  note: string;
  paymentMethod: PaymentMethod;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  totalAmount: number;
  createdAt?: string;
  updatedAt?: string;
  providerConfigured: boolean;
  items: OrderItemDetail[];
  payment: {
    provider?: string;
    method?: PaymentMethod;
    expectedAmount: number;
    paidAmount?: number;
    transactionId?: string | null;
    status: PaymentStatus;
    failureReason?: string | null;
    expiresAt?: string | null;
    verifiedAt?: string | null;
    qrPayload: QrPayload | null;
  } | null;
}
