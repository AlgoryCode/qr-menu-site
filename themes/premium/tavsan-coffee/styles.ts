import { themePublicAssetUrl } from "@/themes/assets";
import { ALGORY_MENU_SANS } from "@/themes/shared/algory-fonts";

import { MODERN_BISTRO_CATEGORY_MARKS, MODERN_BISTRO_STYLES } from "@/themes/free/modern-bistro/styles";

export const TAVSAN_COFFEE_BACKGROUND = themePublicAssetUrl("premium", "tavsan-coffee", "tavsan-bg.webp");

/**
 * Turuncu-beyaz, ferah palet. Seçili durumlar dashboard hesap çipiyle aynı dil:
 * açık turuncu zemin, turuncu yazı, yumuşak turuncu halka.
 */
export const TAVSAN_COFFEE_STYLES = `
  ${MODERN_BISTRO_STYLES}

  .tavsan-coffee-menu {
    --tc-orange: #f2711c;
    --tc-orange-strong: #e0600d;
    --tc-tint: #fff3e8;
    --tc-tint-strong: #ffe6d1;
    --tc-ring: rgba(242, 113, 28, 0.25);
    --tc-ring-strong: rgba(242, 113, 28, 0.4);

    --mb-bg: #fffaf5;
    --mb-surface: #ffffff;
    --mb-muted-surface: var(--tc-tint);
    --mb-fg: #2d1d12;
    --mb-muted: #8c705c;
    --mb-border: #f6e4d4;
    --mb-primary: var(--tc-orange);
    --mb-primary-fg: #ffffff;
    --mb-accent: var(--tc-orange-strong);
    --mb-accent-soft: var(--tc-tint);
    --mb-brand-subtitle: var(--tc-orange-strong);
    --mb-cta: var(--tc-orange);
    --mb-cta-soft: var(--tc-tint);
    --mb-card-footer: #ffffff;
    --mb-destructive: #e5484d;
    --mb-font: ${ALGORY_MENU_SANS};
    --mb-shadow: 0 14px 34px -16px rgba(242, 113, 28, 0.45);
    --mb-card-shadow: 0 10px 28px -18px rgba(120, 60, 20, 0.28);

    --lx-bg: var(--mb-bg);
    --lx-fg: var(--mb-fg);
    --lx-card: var(--mb-surface);
    --lx-card-fg: var(--mb-fg);
    --lx-card-muted: rgba(45, 29, 18, 0.72);
    --lx-muted: var(--mb-muted);
    --lx-border: var(--mb-border);
    --lx-gold: var(--mb-primary);
    --lx-gold-soft: var(--mb-accent);
    --lx-primary-fg: var(--mb-primary-fg);
    --lx-destructive: var(--mb-destructive);
    --lx-destructive-fg: #ffffff;
    --lx-gradient-gold: linear-gradient(135deg, #f7954a, var(--tc-orange));

    position: relative;
    isolation: isolate;
    background-color: var(--mb-bg);
    color: var(--mb-fg);
  }

  /* Tam sayfa arka plan: Tavşan Coffe tabelası, beyaz bir tülün arkasında. */
  .tavsan-coffee-menu::before,
  .tavsan-coffee-menu::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }

  .tavsan-coffee-menu::before {
    background-image: url("${TAVSAN_COFFEE_BACKGROUND}");
    background-repeat: no-repeat;
    background-position: center 58%;
    background-size: min(150vw, 1100px) auto;
    filter: blur(1px) saturate(1.15);
    opacity: 0.9;
  }

  /* Okunabilirlik için yumuşak beyaz tül; tabelanın rengi hissedilsin. */
  .tavsan-coffee-menu::after {
    background: linear-gradient(
      180deg,
      rgba(255, 250, 245, 0.62) 0%,
      rgba(255, 250, 245, 0.72) 45%,
      rgba(255, 250, 245, 0.8) 100%
    );
  }

  /* Geniş ekranda tabela kenarlarda kalsın, içerik sütunu sakin beyaz. */
  @media (min-width: 640px) {
    .tavsan-coffee-menu::before {
      background-size: cover;
      background-position: center;
    }

    .tavsan-coffee-menu > .max-w-xl {
      background: rgba(255, 250, 245, 0.78);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      box-shadow: 0 0 0 1px rgba(246, 228, 212, 0.8), 0 30px 80px -40px rgba(120, 60, 20, 0.35);
    }
  }

  /* Hero: kapak görseli yoksa tabelanın tamamı görünsün. */
  .tavsan-coffee-menu [data-mb-hero-media] {
    background:
      radial-gradient(70% 90% at 50% 45%, #ffffff 0%, #fff3e8 70%, #ffe6d1 100%);
  }

  .tavsan-coffee-menu [data-mb-hero-media][data-theme-default="true"] img {
    object-fit: contain;
    padding: 0.5rem 0 3.25rem;
    -webkit-mask-image: radial-gradient(closest-side at 50% 46%, #000 78%, transparent 100%);
    mask-image: radial-gradient(closest-side at 50% 46%, #000 78%, transparent 100%);
  }

  .tavsan-coffee-menu [data-mb-hero-action] {
    background: rgba(255, 255, 255, 0.88);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1px var(--mb-border);
  }

  .tavsan-coffee-menu [data-mb-hero-action]:hover {
    background: var(--tc-tint);
    box-shadow: 0 0 0 2px var(--tc-ring);
  }

  .tavsan-coffee-menu [data-mb-hero-title] {
    background: rgba(255, 255, 255, 0.82);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }

  /* Üst bar ve çekmece: yarı saydam beyaz. */
  .tavsan-coffee-menu .mb-solid-nav {
    background: rgba(255, 255, 255, 0.86);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .tavsan-coffee-menu .mb-nav-drawer {
    background: rgba(255, 255, 255, 0.97);
  }

  /* Çip ve sekmeler: dashboard hesap butonu dili, turuncu. */
  .tavsan-coffee-menu [data-mb-chip] {
    border: 0;
    background: #ffffff;
    color: var(--mb-fg);
    box-shadow: 0 0 0 1px var(--mb-border);
    transition: box-shadow 0.18s ease, background-color 0.18s ease, color 0.18s ease;
  }

  .tavsan-coffee-menu [data-mb-chip]:hover {
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 2px var(--tc-ring);
  }

  .tavsan-coffee-menu [data-mb-chip][data-active="true"] {
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
  }

  .tavsan-coffee-menu [data-mb-rail-card] {
    border-color: transparent;
    box-shadow: 0 0 0 1px var(--mb-border), var(--mb-card-shadow);
    transition: box-shadow 0.18s ease, background-color 0.18s ease;
  }

  .tavsan-coffee-menu [data-mb-rail-card]:hover {
    box-shadow: 0 0 0 2px var(--tc-ring), var(--mb-card-shadow);
  }

  .tavsan-coffee-menu [data-mb-rail-card][data-active="true"] {
    border-color: transparent;
    background: var(--tc-tint);
    box-shadow: 0 0 0 2px var(--tc-ring-strong), var(--mb-card-shadow);
  }

  .tavsan-coffee-menu [data-mb-rail-card][data-active="true"] [data-mb-rail-label] {
    color: var(--tc-orange-strong);
  }

  /* Ürün kartları biraz daha hafif ve yuvarlak. */
  .tavsan-coffee-menu [data-mb-product-card] {
    border-color: var(--mb-border);
    background: rgba(255, 255, 255, 0.94);
  }

  /* Giriş ekranı ve paylaşılan paneller. */
  .tavsan-coffee-menu .bg-gradient-gold {
    background-image: var(--lx-gradient-gold);
    color: #ffffff;
    box-shadow: var(--mb-shadow);
  }

  .tavsan-coffee-menu .text-gradient-gold {
    background-image: var(--lx-gradient-gold);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .tavsan-coffee-menu .mn-ai-ask-btn {
    background: linear-gradient(120deg, #f2711c, #ffb27a, #f2711c);
    background-size: 220% 220%;
    box-shadow: 0 0 14px rgba(242, 113, 28, 0.22);
  }

  .tavsan-coffee-menu .mn-ai-ask-btn:hover {
    box-shadow: 0 0 18px rgba(242, 113, 28, 0.32);
  }

  .tavsan-coffee-menu .mn-ai-ask-btn__inner {
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
  }
`;

export const TAVSAN_COFFEE_CATEGORY_MARKS = MODERN_BISTRO_CATEGORY_MARKS;
