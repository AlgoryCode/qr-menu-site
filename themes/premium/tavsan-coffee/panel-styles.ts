/**
 * Tavşan Coffee: sohbet penceresi, sohbet kartları ve sepet paneli.
 * Sohbet `body`'ye portal ile açılır; kök sınıfı `tavsan-coffee-chef-chat`.
 * Sepet paneli temanın kök sınıfını (`tavsan-coffee-menu`) alır.
 * Paylaşılan bileşenlere dokunmamak için Tailwind sınıflarını `[class*=…]` ile hedefliyoruz.
 */
export function tavsanCoffeePanelStyles(mascotUrl: string, backgroundUrl: string) {
  return String.raw`
  /* ================= Sohbet penceresi ================= */
  .tavsan-coffee-chef-chat {
    --tc-orange: #f2711c;
    --tc-orange-strong: #e0600d;
    --tc-tint: #fff3e8;
    --tc-tint-strong: #ffe6d1;
    --tc-ring: rgba(242, 113, 28, 0.25);
    --tc-ring-strong: rgba(242, 113, 28, 0.4);
    --tc-fg: #2d1d12;
    --tc-muted: #8c705c;
    --tc-border: #f6e4d4;
    background: #fffaf5 !important;
    color: var(--tc-fg);
  }

  /* Dekor katmanı: sıcak degrade + çok silik tabela. */
  .tavsan-coffee-chef-chat > div > div:first-child {
    background:
      radial-gradient(ellipse at top, rgba(255, 255, 255, 0.95), transparent 60%),
      radial-gradient(ellipse at bottom right, rgba(255, 178, 122, 0.22), transparent 50%),
      linear-gradient(180deg, #fffaf5 0%, #fff1e4 100%) !important;
  }

  .tavsan-coffee-chef-chat > div > div:first-child::after {
    content: "";
    position: absolute;
    inset: auto -10% -12% auto;
    width: min(70vw, 420px);
    aspect-ratio: 1;
    border-radius: 9999px;
    background: url("${backgroundUrl}") center / 112% no-repeat;
    opacity: 0.08;
    filter: saturate(0.8);
  }

  /* Üst bar */
  .tavsan-coffee-chef-chat header {
    background: rgba(255, 255, 255, 0.78) !important;
    border-bottom-color: var(--tc-border) !important;
  }

  .tavsan-coffee-chef-chat header p:first-child {
    color: var(--tc-fg) !important;
    font-weight: 800;
    letter-spacing: -0.015em;
  }

  .tavsan-coffee-chef-chat header p:last-child {
    color: var(--tc-muted) !important;
  }

  .tavsan-coffee-chef-chat header [class*="bg-emerald"],
  .tavsan-coffee-chef-chat header [class*="bg-green"] {
    background-color: var(--tc-orange) !important;
  }

  .tavsan-coffee-chef-chat [data-chef-avatar] {
    background: #ffffff !important;
    box-shadow: 0 0 0 2px var(--tc-ring-strong), 0 6px 16px -8px rgba(242, 113, 28, 0.55) !important;
  }

  .tavsan-coffee-chef-chat header button {
    background: var(--tc-tint) !important;
    color: var(--tc-orange-strong) !important;
    box-shadow: 0 0 0 1px var(--tc-ring);
    transition: box-shadow 0.18s ease, background-color 0.18s ease;
  }

  .tavsan-coffee-chef-chat header button:hover {
    background: var(--tc-tint-strong) !important;
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
  }

  /* Mesaj balonları */
  .tavsan-coffee-chef-chat [data-chef-scroll] {
    scrollbar-color: #f6c8a6 transparent;
  }

  .tavsan-coffee-chef-chat [data-chef-scroll] .b[class*="bg-white/80"] {
    background: #ffffff !important;
    border-color: var(--tc-border) !important;
    color: var(--tc-fg);
    box-shadow: 0 10px 28px -18px rgba(120, 60, 20, 0.35) !important;
  }

  .tavsan-coffee-chef-chat [data-chef-scroll] .b[class*="bg-white/80"] p {
    color: var(--tc-fg) !important;
    line-height: 1.55;
  }

  .tavsan-coffee-chef-chat [data-chef-scroll] .b[class*="bg-[#2a3833]"] {
    background: linear-gradient(135deg, #f7954a, var(--tc-orange)) !important;
    color: #ffffff !important;
    box-shadow: 0 12px 26px -14px rgba(242, 113, 28, 0.75) !important;
  }

  .tavsan-coffee-chef-chat [class*="animate-chef-typing-dot"] {
    background-color: var(--tc-orange) !important;
  }

  .tavsan-coffee-chef-chat [class*="animate-chef-hand-wave"] {
    color: var(--tc-orange) !important;
  }

  /* Hızlı öneri çipleri */
  .tavsan-coffee-chef-chat button[class*="rounded-full"][class*="bg-[#f7f8f7]"] {
    border-color: transparent !important;
    background: #ffffff !important;
    color: var(--tc-fg) !important;
    font-weight: 600;
    box-shadow: 0 0 0 1px var(--tc-border);
    transition: box-shadow 0.18s ease, background-color 0.18s ease, color 0.18s ease;
  }

  .tavsan-coffee-chef-chat button[class*="rounded-full"][class*="bg-[#f7f8f7]"]:hover {
    background: var(--tc-tint) !important;
    color: var(--tc-orange-strong) !important;
    box-shadow: 0 0 0 2px var(--tc-ring);
  }

  .tavsan-coffee-chef-chat button[class*="bg-[#f7f8f7]"] svg {
    color: var(--tc-orange) !important;
  }

  /* Bölüm başlıkları */
  .tavsan-coffee-chef-chat [class*="text-[12px]"][class*="font-bold"],
  .tavsan-coffee-chef-chat [class*="text-[11px]"][class*="font-bold"] {
    color: var(--tc-orange-strong) !important;
    letter-spacing: 0.01em;
  }

  /* Ürün kartları (yatay şerit) */
  .tavsan-coffee-chef-chat [data-chef-scroll] [class*="snap-start"][class*="rounded-lg"][class*="bg-white"] {
    border-radius: 1rem !important;
    border-color: var(--tc-border) !important;
    box-shadow: 0 12px 26px -18px rgba(120, 60, 20, 0.45) !important;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .tavsan-coffee-chef-chat [data-chef-scroll] [class*="snap-start"][class*="rounded-lg"][class*="bg-white"]:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 2px var(--tc-ring), 0 16px 30px -18px rgba(120, 60, 20, 0.5) !important;
  }

  .tavsan-coffee-chef-chat [class*="snap-start"] [class*="bg-[#e8ebe9]"],
  .tavsan-coffee-chef-chat article [class*="bg-[#e8ebe9]"] {
    background: var(--tc-tint) !important;
  }

  .tavsan-coffee-chef-chat [class*="snap-start"] p[class*="text-[#1c2824]"],
  .tavsan-coffee-chef-chat article h4 {
    color: var(--tc-fg) !important;
    font-weight: 700;
  }

  .tavsan-coffee-chef-chat [class*="snap-start"] p[class*="tabular-nums"],
  .tavsan-coffee-chef-chat article p[class*="tabular-nums"] {
    color: var(--tc-orange-strong) !important;
    font-weight: 800;
  }

  .tavsan-coffee-chef-chat [class*="snap-start"] [class*="border-t"] {
    border-top-color: var(--tc-border) !important;
  }

  /* Ürün kartı (geniş) */
  .tavsan-coffee-chef-chat [data-chef-scroll] article[class*="rounded-[1.1rem]"] {
    background: #ffffff !important;
    border-color: var(--tc-border) !important;
    box-shadow: 0 14px 30px -20px rgba(120, 60, 20, 0.45) !important;
  }

  .tavsan-coffee-chef-chat article button[class*="rounded-[0.7rem]"] {
    border-color: var(--tc-border) !important;
    color: var(--tc-orange-strong) !important;
    font-weight: 600;
  }

  .tavsan-coffee-chef-chat article button[class*="rounded-[0.7rem]"]:hover {
    background: var(--tc-tint) !important;
  }

  /* Sepete ekle butonu */
  .tavsan-coffee-chef-chat .petek-chef-add-button {
    background: var(--tc-orange) !important;
    box-shadow: 0 8px 18px -8px rgba(242, 113, 28, 0.75) !important;
    transition: transform 0.18s ease, background-color 0.18s ease;
  }

  .tavsan-coffee-chef-chat .petek-chef-add-button:hover {
    background: var(--tc-orange-strong) !important;
    transform: scale(1.06);
  }

  .tavsan-coffee-chef-chat [class*="border-[#d93f6b]"] {
    border-color: var(--tc-orange) !important;
    box-shadow: 0 10px 28px rgba(242, 113, 28, 0.35) !important;
  }

  .tavsan-coffee-chef-chat [class*="bg-[#d93f6b]"] {
    background-color: var(--tc-orange) !important;
  }

  /* Geri bildirim */
  .tavsan-coffee-chef-chat [data-chef-scroll] button[class*="h-8"][class*="w-8"][class*="border"] {
    border-color: var(--tc-border) !important;
    color: var(--tc-muted);
  }

  .tavsan-coffee-chef-chat [data-chef-scroll] button[class*="h-8"][class*="w-8"][class*="border"]:hover,
  .tavsan-coffee-chef-chat [data-chef-scroll] button[aria-pressed="true"] {
    background: var(--tc-tint) !important;
    border-color: var(--tc-ring-strong) !important;
    color: var(--tc-orange-strong) !important;
  }

  /* Yazma alanı */
  .tavsan-coffee-chef-chat form {
    background: rgba(255, 255, 255, 0.72) !important;
    border-top-color: var(--tc-border) !important;
  }

  .tavsan-coffee-chef-chat form > div {
    border-color: transparent !important;
    background: #ffffff !important;
    box-shadow: 0 0 0 1px var(--tc-border), 0 12px 28px -18px rgba(120, 60, 20, 0.4) !important;
    transition: box-shadow 0.18s ease;
  }

  .tavsan-coffee-chef-chat form > div:focus-within {
    box-shadow: 0 0 0 2px var(--tc-ring-strong), 0 12px 28px -18px rgba(120, 60, 20, 0.4) !important;
  }

  .tavsan-coffee-chef-chat form input {
    color: var(--tc-fg) !important;
  }

  .tavsan-coffee-chef-chat form input::placeholder {
    color: #b09684 !important;
  }

  .tavsan-coffee-chef-chat form button:last-child {
    background: var(--tc-orange) !important;
    color: #ffffff !important;
    box-shadow: 0 8px 18px -8px rgba(242, 113, 28, 0.75);
  }

  .tavsan-coffee-chef-chat form button:last-child:disabled {
    background: #f6c8a6 !important;
    box-shadow: none;
    opacity: 1 !important;
  }

  .tavsan-coffee-chef-chat .petek-chat-cart-button-inline {
    background: var(--tc-tint) !important;
    color: var(--tc-orange-strong) !important;
  }

  .tavsan-coffee-chef-chat .petek-chat-cart-button-inline span[class*="bg-[#2a3833]"] {
    background: var(--tc-orange) !important;
  }

  /* Sohbetteki şef avatarı (balon yanında) */
  .tavsan-coffee-chef-chat [data-chef-scroll] img[src*="tavsan-mascot"] {
    background: #ffffff;
    border-radius: 9999px;
  }

  /* ================= Sepet paneli ================= */
  .tavsan-coffee-menu[role="dialog"] .pw-cart-header {
    padding-bottom: 0.25rem;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-header h2 {
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--mb-fg);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-title-icon {
    display: inline-flex;
    width: 2rem;
    height: 2rem;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1.5px var(--tc-ring);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-description {
    color: var(--mb-muted);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-item {
    border: 0;
    border-radius: 1rem;
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--mb-border), 0 10px 24px -18px rgba(120, 60, 20, 0.4);
    padding: 0.75rem 0.85rem;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-item-icon {
    display: inline-flex;
    width: 2.25rem;
    height: 2.25rem;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 0.75rem;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-item p.font-semibold {
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--mb-fg);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-unit-price {
    color: var(--tc-orange-strong);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-option-pill {
    border-radius: 9999px;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-quantity {
    gap: 0.25rem;
    padding: 0.2rem;
    border-radius: 9999px;
    background: var(--tc-tint);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-quantity button {
    width: 1.875rem;
    height: 1.875rem;
    border: 0;
    border-radius: 9999px;
    background: #ffffff;
    color: var(--tc-orange-strong);
    box-shadow: 0 2px 6px -2px rgba(120, 60, 20, 0.3);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-quantity button:hover {
    box-shadow: 0 0 0 2px var(--tc-ring);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-quantity span {
    font-weight: 800;
    color: var(--mb-fg);
    font-variant-numeric: tabular-nums;
  }

  .tavsan-coffee-menu[role="dialog"] textarea {
    border-radius: 0.9rem;
    border-color: var(--mb-border);
    background: #ffffff;
  }

  .tavsan-coffee-menu[role="dialog"] textarea:focus {
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
    --tw-ring-color: transparent;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-total {
    padding: 0.9rem 1rem;
    border-radius: 1rem;
    background: var(--tc-tint);
    color: var(--mb-fg);
    font-size: 0.95rem;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-total > span:last-child {
    font-size: 1.125rem;
    font-weight: 800;
    color: var(--tc-orange-strong);
    font-variant-numeric: tabular-nums;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-submit {
    border-radius: 9999px;
    padding-block: 0.95rem;
    background: linear-gradient(135deg, #f7954a, var(--tc-orange));
    color: #ffffff;
    font-weight: 700;
    letter-spacing: -0.005em;
    box-shadow: 0 14px 28px -14px rgba(242, 113, 28, 0.8);
    transition: transform 0.18s ease, box-shadow 0.18s ease;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-submit:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 18px 32px -14px rgba(242, 113, 28, 0.85);
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 2rem 1rem;
    text-align: center;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-empty-icon {
    width: 4.5rem;
    height: 4.5rem;
    background: url("${mascotUrl}") center / contain no-repeat;
  }

  .tavsan-coffee-menu[role="dialog"] .pw-cart-empty-icon svg,
  .tavsan-coffee-menu[role="dialog"] .pw-cart-empty-sparkle {
    display: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    .tavsan-coffee-menu[role="dialog"] .pw-cart-item {
      animation: tc-fade-up 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .tavsan-coffee-chef-chat [data-chef-scroll] [class*="snap-start"][class*="rounded-lg"] {
      animation: tc-fade-up 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
  }

  @keyframes tc-fade-up {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: none; }
  }
`;
}
