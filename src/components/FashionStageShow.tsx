'use client';

import {
  Button,
  Count,
  Icon,
  Stage,
  Toast,
  Window,
  type Act,
  type LookTokens,
  type Script,
} from './stageshow-kit';

type SizeOption = 'S' | 'M' | 'L';

interface WalkthroughState {
  size: SizeOption;
  cartCount: number;
  added: boolean;
  showToast: boolean;
}

const INITIAL_STATE: WalkthroughState = {
  size: 'S',
  cartCount: 0,
  added: false,
  showToast: false,
};

const POSTER_STATE: WalkthroughState = {
  size: 'M',
  cartCount: 1,
  added: true,
  showToast: true,
};

const SIZES: readonly SizeOption[] = ['S', 'M', 'L'];

const ATELIER_TOKENS: LookTokens = {
  '--ss-canvas': '#FAF8F5',
  '--ss-surface': '#FFFFFF',
  '--ss-chrome': '#FAF8F5',
  '--ss-well': '#F5F3EF',
  '--ss-text-strong': '#1C1917',
  '--ss-text': '#57534E',
  '--ss-text-faint': '#78716C',
  '--ss-line': '#E5DFD5',
  '--ss-line-faint': 'rgba(28, 25, 23, 0.06)',
  '--ss-ink-1': 'rgba(28, 25, 23, 0.04)',
  '--ss-ink-2': 'rgba(28, 25, 23, 0.07)',
  '--ss-ink-4': 'rgba(28, 25, 23, 0.14)',
  '--ss-accent': '#92400E',
  '--ss-accent-2': '#78350F',
  '--ss-accent-soft': 'rgba(146, 64, 14, 0.1)',
  '--ss-accent-text': '#92400E',
  '--ss-radius-window': '0px',
  '--ss-radius-md': '8px',
  '--ss-radius-lg': '10px',
  '--ss-font': 'var(--font-sans), system-ui, sans-serif',
  '--ss-shadow-window': 'none',
};

const walkthroughScript: Script<WalkthroughState> = async (a: Act<WalkthroughState>) => {
  a.mark('idle');
  await a.wait(650);

  // Beat 1: Choose size M
  a.mark('select-size');
  await a.move('size-M');
  await a.wait(120);
  await a.click();
  await a.set({ size: 'M' });
  await a.wait(420);

  // Beat 2: Add to cart & reveal confirmation toast
  a.mark('add-to-cart');
  await a.move('add-btn');
  await a.wait(120);
  await a.click();
  await a.set({ cartCount: 1, added: true, showToast: true });

  // Beat 3: Step cursor back to calm rest spot and hold the payoff
  await a.wait(220);
  await a.move('rest-spot');
  a.mark('payoff');
  await a.wait(2200);

  // Beat 4: Graceful reset to initial state for seamless loop
  await a.set({ showToast: false, added: false });
  await a.wait(360);
  await a.snap({ size: 'S', cartCount: 0 });
  await a.wait(450);
};

/**
 * Interactive Stageshow product walkthrough for BuyNow Atelier.
 * Demonstrates selecting size M on "Áo Blazer Linen Beige" and adding to cart.
 */
export function FashionStageShow() {
  return (
    <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] shadow-[0_24px_48px_-20px_rgba(28,25,23,0.14)] select-none">
      <Stage<WalkthroughState>
        width={560}
        height={352}
        initial={INITIAL_STATE}
        poster={POSTER_STATE}
        script={walkthroughScript}
        play="loop"
        theme="light"
        palette="accent"
        fidelity="realistic"
        accent="#92400E"
        tokens={ATELIER_TOKENS}
        unframed
        cursor={{ at: 'rest-spot', kind: 'pointer', ripple: true, idle: 3800 }}
      >
        {(s) => (
          <Window
            url="atelier.buynow.vn/linen-blazer-beige"
            urlShape="pill"
            lights="grey"
            style={{ width: '100%', height: '100%' }}
            toolbar={
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: s.cartCount > 0 ? '#1C1917' : '#F5F3EF',
                  color: s.cartCount > 0 ? '#FAF8F5' : '#44403C',
                  border: '1px solid #E5DFD5',
                  fontSize: '11px',
                  fontWeight: 600,
                  transition: 'background-color 220ms ease, color 220ms ease',
                }}
              >
                <span>Giỏ</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '16px',
                    height: '16px',
                    padding: '0 4px',
                    borderRadius: '999px',
                    background: s.cartCount > 0 ? '#92400E' : 'rgba(28, 25, 23, 0.1)',
                    color: s.cartCount > 0 ? '#FAF8F5' : '#1C1917',
                    fontSize: '10px',
                    fontWeight: 700,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  <Count value={s.cartCount} duration={360} />
                </span>
              </div>
            }
            body={{
              style: {
                position: 'relative',
                padding: '18px 20px',
                background: '#FAF8F5',
                display: 'grid',
                gridTemplateColumns: '204px 1fr',
                gap: '20px',
                alignItems: 'center',
              },
            }}
          >
            {/* Left: Clean Unobstructed Studio Product Frame */}
            <div
              style={{
                position: 'relative',
                height: '258px',
                borderRadius: '8px',
                overflow: 'hidden',
                background: '#F5F3EF',
              }}
            >
              <img
                src="/images/products/linen-blazer-beige.jpg"
                alt="Áo Blazer Linen Beige"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Right: Editorial Details & Interactive Controls */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                minWidth: 0,
                height: '100%',
                position: 'relative',
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#8C7A6B',
                }}
              >
                BuyNow Atelier · Áo Khoác
              </span>

              <h3
                style={{
                  margin: '6px 0 0',
                  fontFamily: 'var(--font-display), Georgia, serif',
                  fontSize: '21px',
                  fontWeight: 600,
                  lineHeight: 1.18,
                  color: '#1C1917',
                  letterSpacing: '-0.02em',
                }}
              >
                Áo Blazer Linen Beige
              </h3>

              <p
                style={{
                  margin: '6px 0 0',
                  fontSize: '11.5px',
                  lineHeight: 1.48,
                  color: '#57534E',
                }}
              >
                Linen Pháp dệt thoi thoáng nhẹ, phom tailored thanh lịch.
              </p>

              <div
                style={{
                  marginTop: '12px',
                  fontSize: '17px',
                  fontWeight: 700,
                  color: '#1C1917',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '-0.01em',
                }}
              >
                1.450.000 ₫
              </div>

              {/* Size Selector */}
              <div style={{ marginTop: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '7px',
                    fontSize: '10.5px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  <span style={{ fontWeight: 600, color: '#78716C' }}>Kích cỡ</span>
                  <span style={{ fontWeight: 600, color: '#92400E' }}>Size {s.size}</span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {SIZES.map((sz) => {
                    const active = s.size === sz;
                    return (
                      <span
                        key={sz}
                        role="button"
                        aria-pressed={active}
                        data-target={`size-${sz}`}
                        data-cursor="hand"
                        className="atelier-size-pill"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '40px',
                          height: '32px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: active ? 600 : 500,
                          background: active ? '#1C1917' : '#FFFFFF',
                          color: active ? '#FAF8F5' : '#44403C',
                          border: active ? '1px solid #1C1917' : '1px solid #E5DFD5',
                        }}
                      >
                        {sz}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Primary CTA */}
              <div
                style={{
                  marginTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <Button
                  data-target="add-btn"
                  variant="primary"
                  size="large"
                  icon={s.added ? <Icon name="check" size={14} /> : undefined}
                  style={{
                    background: s.added ? '#15803D' : '#1C1917',
                    color: '#FAF8F5',
                    borderRadius: '6px',
                    paddingInline: '18px',
                    fontSize: '11.5px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  {s.added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}
                </Button>
              </div>

              {/* Calm rest target in the open top-right margin, clear of the bottom-right Toast */}
              <span
                data-target="rest-spot"
                aria-hidden
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '8px',
                  width: '8px',
                  height: '8px',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Confirmation Toast */}
            <div
              style={{
                position: 'absolute',
                right: '14px',
                bottom: '14px',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            >
              <Toast
                show={s.showToast}
                icon={<Icon name="check" size={13} />}
                style={{
                  background: '#1C1917',
                  color: '#FAF8F5',
                  border: '1px solid rgba(250, 248, 245, 0.14)',
                  fontWeight: 500,
                }}
              >
                {`Đã thêm Blazer Linen (${s.size})`}
              </Toast>
            </div>
          </Window>
        )}
      </Stage>
    </div>
  );
}

export default FashionStageShow;
