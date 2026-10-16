import { themePublicAssetUrl } from "@/themes/assets";

import { ALGORY_MENU_FONT_FACE } from "@/themes/shared/algory-fonts";

export const KAHVE_SOKAGI_DISPLAY = "Epilogue, Manrope, ui-sans-serif, system-ui, sans-serif";
export const KAHVE_SOKAGI_SANS = '"Plus Jakarta Sans", Manrope, ui-sans-serif, system-ui, sans-serif';

export const KAHVE_SOKAGI_STYLES = `
  ${ALGORY_MENU_FONT_FACE}
  @import url("https://fonts.googleapis.com/css2?family=Epilogue:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap");

  .kahve-sokagi-menu {
    --lx-bg: #fbf9f5;
    --lx-fg: #1b1c1a;
    --lx-card: #ffffff;
    --lx-card-fg: #1b1c1a;
    --lx-card-muted: #50443e;
    --lx-muted: #50443e;
    --lx-border: rgba(212, 195, 187, 0.55);
    --lx-gold: #a23f00;
    --lx-gold-soft: #fc7127;
    --lx-primary-fg: #ffffff;
    --lx-destructive: #ba1a1a;
    --lx-destructive-fg: #ffffff;
    --menu-frame-bg: #fbf9f5;
    --menu-frame-border: rgba(212, 195, 187, 0.55);
    --lx-gradient-gold: linear-gradient(135deg, #a23f00, #fc7127);
    --lx-chip: #efeeea;
    --ks-primary: #311908;
    --ks-primary-deep: #251307;
    --ks-secondary: #a23f00;
    --ks-secondary-container: #fc7127;
    --ks-amber: #fcd34d;
    --ks-surface: #fbf9f5;
    --ks-surface-low: #f5f3ef;
    --ks-surface-high: #eae8e4;
    --ks-card-radius: 1rem;
    --ks-shadow: 0 8px 24px rgba(49, 25, 8, 0.08);
    --ks-hero-shadow: 0 12px 32px rgba(49, 25, 8, 0.28);
    background-color: var(--lx-bg);
    color: var(--lx-fg);
    font-family: ${KAHVE_SOKAGI_SANS};
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
  }

  .kahve-sokagi-menu .font-display {
    font-family: ${KAHVE_SOKAGI_DISPLAY};
    letter-spacing: -0.03em;
    font-weight: 800;
  }

  .kahve-sokagi-menu .text-gradient-gold {
    color: var(--lx-gold);
    background-image: none;
  }

  .kahve-sokagi-menu .bg-gradient-gold { background-image: var(--lx-gradient-gold); }
  .kahve-sokagi-menu .lx-bg { background-color: var(--lx-bg); }
  .kahve-sokagi-menu .lx-fg { color: var(--lx-fg); }
  .kahve-sokagi-menu .lx-muted { color: var(--lx-muted); }
  .kahve-sokagi-menu .lx-card-fg { color: var(--lx-card-fg); }
  .kahve-sokagi-menu .lx-card-muted { color: var(--lx-card-muted); }
  .kahve-sokagi-menu .lx-gold { color: var(--lx-gold); }
  .kahve-sokagi-menu .lx-gold-bg { background-color: var(--lx-gold); }
  .kahve-sokagi-menu .lx-card-bg { background-color: var(--lx-card); }
  .kahve-sokagi-menu .lx-border { border-color: var(--lx-border); }
  .kahve-sokagi-menu .lx-destructive { color: var(--lx-destructive); }
  .kahve-sokagi-menu .text-muted-foreground { color: var(--lx-muted); }
  .kahve-sokagi-menu .text-foreground { color: var(--lx-fg); }
  .kahve-sokagi-menu .text-destructive { color: var(--lx-destructive); }
  .kahve-sokagi-menu .bg-background, .kahve-sokagi-menu .bg-card { background-color: var(--lx-card); }
  .kahve-sokagi-menu .bg-muted { background-color: var(--ks-surface-low); }
  .kahve-sokagi-menu .bg-foreground { background-color: var(--ks-primary); color: var(--lx-primary-fg); }
  .kahve-sokagi-menu .text-background { color: var(--lx-primary-fg); }
  .kahve-sokagi-menu .border-border { border-color: var(--lx-border); }
  .kahve-sokagi-menu .menu-footer { background-color: var(--ks-surface-low); }

  .kahve-sokagi-menu .ks-soft-card {
    border-radius: var(--ks-card-radius);
    background-color: var(--lx-card);
    border: 1px solid var(--lx-border);
    box-shadow: var(--ks-shadow);
  }

  .kahve-sokagi-menu .ks-scrollbar-none {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .kahve-sokagi-menu .ks-scrollbar-none::-webkit-scrollbar { display: none; }

  .kahve-sokagi-menu input, .kahve-sokagi-menu textarea, .kahve-sokagi-menu select {
    color: var(--lx-fg);
    background-color: var(--lx-card);
    border-color: var(--lx-border);
  }
  .kahve-sokagi-menu input::placeholder, .kahve-sokagi-menu textarea::placeholder { color: var(--lx-muted); }

  @keyframes ks-ai-fab-pulse {
    0%, 100% { transform: scale(1); opacity: 0.55; }
    50% { transform: scale(1.06); opacity: 0.85; }
  }
  @keyframes ks-ai-fab-spark {
    0%, 100% { transform: rotate(0deg) scale(1); opacity: 0.9; }
    50% { transform: rotate(12deg) scale(1.05); opacity: 1; }
  }

  .kahve-sokagi-menu .ks-ai-ask-fab {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    border: 0;
    background: transparent;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: transform 0.2s ease;
  }
  .kahve-sokagi-menu .ks-ai-ask-fab:hover {
    transform: translateY(-2px);
  }
  .kahve-sokagi-menu .ks-ai-ask-fab:active {
    transform: scale(0.96);
  }
  .kahve-sokagi-menu .ks-ai-ask-fab:disabled {
    opacity: 0;
    pointer-events: none;
  }
  .kahve-sokagi-menu .ks-ai-ask-fab__halo {
    position: absolute;
    top: 0.15rem;
    left: 50%;
    width: 3.65rem;
    height: 3.65rem;
    margin-left: -1.825rem;
    border-radius: 9999px;
    background: radial-gradient(circle, rgba(252, 113, 39, 0.35) 0%, rgba(252, 113, 39, 0) 70%);
    animation: ks-ai-fab-pulse 2.8s ease-in-out infinite;
    pointer-events: none;
  }
  .kahve-sokagi-menu .ks-ai-ask-fab__body {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 3.25rem;
    height: 3.25rem;
    border-radius: 9999px;
    background: linear-gradient(145deg, #3d1c0a 0%, #251307 55%, #311908 100%);
    box-shadow:
      0 0 0 2px #fff,
      0 0 0 4px rgba(252, 113, 39, 0.45),
      0 10px 24px rgba(49, 25, 8, 0.35);
  }
  .kahve-sokagi-menu .ks-ai-ask-fab__avatar {
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
    object-fit: cover;
  }
  .kahve-sokagi-menu .ks-ai-ask-fab__spark {
    width: 1.35rem;
    height: 1.35rem;
    color: #fcd34d;
    animation: ks-ai-fab-spark 2.6s ease-in-out infinite;
  }
  .kahve-sokagi-menu .ks-ai-ask-fab__badge {
    position: absolute;
    right: -0.15rem;
    top: -0.1rem;
    min-width: 1.25rem;
    padding: 0.1rem 0.3rem;
    border-radius: 9999px;
    background: linear-gradient(135deg, #fc7127, #fcd34d);
    font-size: 0.5rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    color: #251307;
    box-shadow: 0 2px 6px rgba(162, 63, 0, 0.35);
  }
  .kahve-sokagi-menu .ks-ai-ask-fab__caption {
    display: none;
    max-width: 4.5rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.5625rem;
    font-weight: 800;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: var(--ks-secondary);
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
  }
  @media (min-width: 400px) {
    .kahve-sokagi-menu .ks-ai-ask-fab__caption {
      display: block;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .kahve-sokagi-menu .ks-ai-ask-fab__halo,
    .kahve-sokagi-menu .ks-ai-ask-fab__spark {
      animation: none;
    }
  }

  @keyframes ks-success-ring {
    0% { transform: scale(0.92); opacity: 0.55; }
    70% { opacity: 0.12; }
    100% { transform: scale(1.45); opacity: 0; }
  }
  @keyframes ks-success-card-in {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .pw-success-overlay--kahve {
    background: color-mix(in srgb, #1a0f08 62%, transparent) !important;
    backdrop-filter: blur(10px);
  }
  .kahve-sokagi-menu.pw-success-card--kahve {
    padding: 1.75rem 1.35rem 1.35rem;
    border-color: color-mix(in srgb, var(--ks-secondary) 28%, var(--lx-border));
    background: linear-gradient(168deg, #fff 0%, var(--ks-surface) 48%, #fff7f0 100%);
    box-shadow:
      0 24px 60px rgba(37, 19, 7, 0.35),
      0 0 0 1px rgba(255, 255, 255, 0.65) inset;
    animation: ks-success-card-in 0.45s ease-out both;
  }
  .kahve-sokagi-menu .pw-success-badge-ring {
    border: 2px solid color-mix(in srgb, var(--ks-secondary-container) 55%, transparent);
    animation: ks-success-ring 2s ease-out infinite;
  }
  .kahve-sokagi-menu .pw-success-badge {
    background: var(--lx-gradient-gold);
    color: #fff;
    box-shadow: 0 12px 28px rgba(162, 63, 0, 0.32);
  }
  .kahve-sokagi-menu .pw-success-title {
    color: var(--ks-primary);
  }
  .kahve-sokagi-menu .pw-success-meta-item {
    border: 1px solid color-mix(in srgb, var(--lx-border) 85%, transparent);
    background: color-mix(in srgb, var(--ks-surface-low) 70%, #fff);
    text-align: left;
  }
  .kahve-sokagi-menu .pw-success-meta-label {
    color: color-mix(in srgb, var(--lx-muted) 88%, transparent);
  }
  .kahve-sokagi-menu .pw-success-meta-value {
    color: var(--ks-primary);
    line-height: 1.1;
  }
  .kahve-sokagi-menu .pw-success-done {
    border-color: color-mix(in srgb, var(--ks-secondary) 35%, var(--lx-border));
    background: var(--ks-primary);
    color: #fff;
    transition: transform 0.15s ease, background 0.15s ease;
  }
  .kahve-sokagi-menu .pw-success-done:hover {
    background: var(--ks-primary-deep);
  }
  .kahve-sokagi-menu .pw-success-done:active {
    transform: scale(0.98);
  }
  @media (prefers-reduced-motion: reduce) {
    .kahve-sokagi-menu .pw-success-badge-ring,
    .kahve-sokagi-menu.pw-success-card--kahve {
      animation: none;
    }
  }
`;

export const KAHVE_SOKAGI_HERO_IMAGE = themePublicAssetUrl("free", "kahve-sokagi", "hero-brand.jpg");
export const KAHVE_SOKAGI_LOGO = themePublicAssetUrl("free", "kahve-sokagi", "logo.jpg");
export const KAHVE_SOKAGI_YERLI_URETIM = themePublicAssetUrl("free", "kahve-sokagi", "yerli-uretim.png");

export const KAHVE_SOKAGI_CATEGORY_MARKS = [
  "🥖",
  "🍗",
  "🔥",
  "🍟",
  "🥤",
  "🥗",
  "☕",
  "✨",
] as const;

export function kahveSokagiCategoryMark(index: number) {
  return KAHVE_SOKAGI_CATEGORY_MARKS[index % KAHVE_SOKAGI_CATEGORY_MARKS.length];
}
