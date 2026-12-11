'use client';

import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function ToastBanner() {
  const { toast, dismissToast } = useCart();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-slate-700/80 bg-slate-900/95 px-4 py-3 text-sm font-medium text-white shadow-2xl shadow-slate-950/30 backdrop-blur-md"
    >
      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
        <CheckCircle2 className="h-4 w-4" />
      </span>
      <span className="leading-snug text-slate-100">{toast}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Đóng thông báo"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
