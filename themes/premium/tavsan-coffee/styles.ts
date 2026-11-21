import { themePublicAssetUrl } from "@/themes/assets";
import { ALGORY_MENU_SANS } from "@/themes/shared/algory-fonts";

import { MODERN_BISTRO_CATEGORY_MARKS, MODERN_BISTRO_STYLES } from "@/themes/free/modern-bistro/styles";

import { tavsanCoffeePanelStyles } from "./panel-styles";

export const TAVSAN_COFFEE_BACKGROUND = themePublicAssetUrl("premium", "tavsan-coffee", "tavsan-bg.webp");
export const TAVSAN_COFFEE_MASCOT = themePublicAssetUrl("premium", "tavsan-coffee", "tavsan-mascot.svg");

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

    background-color: var(--mb-bg);
    color: var(--mb-fg);
  }

  .tavsan-coffee-menu.min-h-\\[100dvh\\] {
    position: relative;
    isolation: isolate;
  }

  /* Tam sayfa arka plan: Tavşan Coffe tabelası, beyaz bir tülün arkasında. */
  .tavsan-coffee-menu.min-h-\\[100dvh\\]::before,
  .tavsan-coffee-menu.min-h-\\[100dvh\\]::after {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }

  .tavsan-coffee-menu.min-h-\\[100dvh\\]::before {
    background-image: url("${TAVSAN_COFFEE_BACKGROUND}");
    background-repeat: no-repeat;
    background-position: center 58%;
    background-size: min(150vw, 1100px) auto;
    filter: blur(1px) saturate(1.15);
    opacity: 0.9;
  }

  /* Okunabilirlik için yumuşak beyaz tül; tabelanın rengi hissedilsin. */
  .tavsan-coffee-menu.min-h-\\[100dvh\\]::after {
    background: linear-gradient(
      180deg,
      rgba(255, 250, 245, 0.62) 0%,
      rgba(255, 250, 245, 0.72) 45%,
      rgba(255, 250, 245, 0.8) 100%
    );
  }

  /* Geniş ekranda tabela kenarlarda kalsın, içerik sütunu sakin beyaz. */
  @media (min-width: 640px) {
    .tavsan-coffee-menu.min-h-\\[100dvh\\]::before {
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
    object-fit: cover;
    object-position: center 28%;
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

  /* ---------- Tipografi ---------- */
  .tavsan-coffee-menu {
    font-feature-settings: "ss01", "cv11";
    text-rendering: optimizeLegibility;
  }

  .tavsan-coffee-menu [data-mb-hero-title] h1 {
    font-size: 1.375rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .tavsan-coffee-menu [data-mb-hero-title] p {
    font-size: 0.9375rem;
    letter-spacing: 0.01em;
  }

  .tavsan-coffee-menu [data-mb-product-card] h3 {
    font-size: 0.975rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.3;
  }

  .tavsan-coffee-menu [data-mb-product-card] h3 + p {
    font-size: 0.8125rem;
    line-height: 1.5;
    color: var(--mb-muted);
  }

  .tavsan-coffee-menu [data-mb-product-card] p.text-lg {
    margin-top: 0.5rem;
    font-size: 1rem;
    font-weight: 800;
    color: var(--tc-orange-strong);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
  }

  .tavsan-coffee-menu [data-mb-view="product"] h1,
  .tavsan-coffee-menu [data-mb-view="product"] h2 {
    letter-spacing: -0.015em;
  }

  .tavsan-coffee-menu [data-mb-rail-label] {
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: -0.005em;
  }

  /* ---------- Kartlar ---------- */
  .tavsan-coffee-menu [data-mb-product-card] {
    border-radius: 1.25rem;
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }

  .tavsan-coffee-menu [data-mb-product-card]:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 2px var(--tc-ring), 0 18px 36px -22px rgba(120, 60, 20, 0.4);
  }

  .tavsan-coffee-menu [data-mb-product-card] img {
    transition: transform 0.5s ease;
  }

  .tavsan-coffee-menu [data-mb-product-card]:hover img {
    transform: scale(1.05);
  }

  .tavsan-coffee-menu [data-mb-rail-card] img {
    transition: transform 0.5s ease;
  }

  .tavsan-coffee-menu [data-mb-rail-card]:hover img {
    transform: scale(1.06);
  }

  .tavsan-coffee-menu button:active:not(:disabled) {
    transform: scale(0.97);
  }

  /* Boş durum: maskot eşlik etsin. */
  .tavsan-coffee-menu [data-mb-empty] {
    border-style: solid;
    border-color: var(--mb-border);
    background: rgba(255, 255, 255, 0.9);
    color: var(--mb-muted);
    line-height: 1.5;
  }

  .tavsan-coffee-menu [data-mb-empty]::before {
    content: "";
    display: block;
    width: 3.5rem;
    height: 3.5rem;
    margin: 0 auto 0.625rem;
    background: url("${TAVSAN_COFFEE_MASCOT}") center / contain no-repeat;
    animation: tc-bob 3.2s ease-in-out infinite;
  }

  /* ---------- Animasyonlar ---------- */
  @keyframes tc-fade-up {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: none; }
  }

  @keyframes tc-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes tc-hero-zoom {
    from { transform: scale(1.08); }
    to { transform: scale(1); }
  }

  @keyframes tc-pop {
    0% { opacity: 0; transform: scale(0.85); }
    70% { opacity: 1; transform: scale(1.04); }
    100% { transform: scale(1); }
  }

  @keyframes tc-bob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
  }

  @keyframes tc-ear-left {
    0%, 86%, 100% { transform: rotate(0deg); }
    90% { transform: rotate(-12deg); }
    94% { transform: rotate(4deg); }
  }

  @keyframes tc-ear-right {
    0%, 88%, 100% { transform: rotate(0deg); }
    92% { transform: rotate(12deg); }
    96% { transform: rotate(-4deg); }
  }

  @keyframes tc-blink {
    0%, 92%, 100% { transform: scaleY(1); }
    95% { transform: scaleY(0.1); }
  }

  @keyframes tc-spark {
    0%, 100% { opacity: 0.55; transform: scale(0.9) rotate(0deg); }
    50% { opacity: 1; transform: scale(1.15) rotate(12deg); }
  }

  @media (prefers-reduced-motion: no-preference) {
    .tavsan-coffee-menu [data-mb-view] {
      animation: tc-fade-up 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .tavsan-coffee-menu [data-mb-hero-media][data-theme-default="true"] img {
      animation: tc-hero-zoom 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .tavsan-coffee-menu [data-mb-hero-title] {
      animation: tc-fade-in 0.6s ease 0.15s both;
    }

    .tavsan-coffee-menu [data-mb-hero-media] ~ .absolute.z-10 > * {
      animation: tc-pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
    }

    .tavsan-coffee-menu [data-mb-rail-card],
    .tavsan-coffee-menu [data-mb-product-card] {
      animation: tc-fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .tavsan-coffee-menu [data-mb-rail-card]:nth-child(2),
    .tavsan-coffee-menu *:nth-child(2) > [data-mb-product-card],
    .tavsan-coffee-menu [data-mb-product-card]:nth-child(2) { animation-delay: 0.05s; }
    .tavsan-coffee-menu [data-mb-rail-card]:nth-child(3),
    .tavsan-coffee-menu *:nth-child(3) > [data-mb-product-card],
    .tavsan-coffee-menu [data-mb-product-card]:nth-child(3) { animation-delay: 0.1s; }
    .tavsan-coffee-menu [data-mb-rail-card]:nth-child(4),
    .tavsan-coffee-menu *:nth-child(4) > [data-mb-product-card],
    .tavsan-coffee-menu [data-mb-product-card]:nth-child(4) { animation-delay: 0.15s; }
    .tavsan-coffee-menu [data-mb-rail-card]:nth-child(5),
    .tavsan-coffee-menu *:nth-child(5) > [data-mb-product-card],
    .tavsan-coffee-menu [data-mb-product-card]:nth-child(5) { animation-delay: 0.2s; }
    .tavsan-coffee-menu [data-mb-rail-card]:nth-child(n + 6),
    .tavsan-coffee-menu *:nth-child(n + 6) > [data-mb-product-card],
    .tavsan-coffee-menu [data-mb-product-card]:nth-child(n + 6) { animation-delay: 0.25s; }

    .tavsan-coffee-menu .tc-mascot__ear--left {
      transform-box: fill-box;
      transform-origin: 70% 100%;
    }

    .tavsan-coffee-menu .tc-mascot__ear--right {
      transform-box: fill-box;
      transform-origin: 30% 100%;
    }

    .tavsan-coffee-menu .tc-mascot__eyes {
      transform-box: fill-box;
      transform-origin: center;
    }

    .tavsan-coffee-menu svg[data-animated="true"] .tc-mascot__ear--left { animation: tc-ear-left 4.5s ease-in-out infinite; }
    .tavsan-coffee-menu svg[data-animated="true"] .tc-mascot__ear--right { animation: tc-ear-right 4.5s ease-in-out infinite; }
    .tavsan-coffee-menu svg[data-animated="true"] .tc-mascot__eyes { animation: tc-blink 5.5s ease-in-out infinite; }
  }

  /* Paneller (sepet vb.): yumuşak köşe ve açık zemin. */
  .tavsan-coffee-menu[role="dialog"] {
    background: var(--mb-bg);
    box-shadow: 0 -18px 60px -30px rgba(120, 60, 20, 0.45);
  }

  /* ---------- Bana Sor ---------- */
  .tavsan-coffee-menu .tc-ask-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    max-width: min(46vw, 9.5rem);
    padding: 0.2rem 0.7rem 0.2rem 0.2rem;
    border-radius: 9999px;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1.5px var(--tc-ring), 0 6px 16px -10px rgba(242, 113, 28, 0.6);
    font-family: var(--mb-font);
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: -0.005em;
    line-height: 1;
    transition: box-shadow 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
  }

  .tavsan-coffee-menu .tc-ask-btn:hover {
    background: var(--tc-tint-strong);
    box-shadow: 0 0 0 2px var(--tc-ring-strong), 0 10px 20px -12px rgba(242, 113, 28, 0.7);
    transform: translateY(-1px);
  }

  .tavsan-coffee-menu .tc-ask-btn:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--tc-ring-strong);
  }

  .tavsan-coffee-menu .tc-ask-btn__mascot {
    width: 1.875rem;
    height: 1.875rem;
    flex-shrink: 0;
    border-radius: 9999px;
    background: #ffffff;
    box-shadow: 0 0 0 1.5px #ffffff;
  }

  .tavsan-coffee-menu .tc-ask-btn__label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tavsan-coffee-menu .tc-ask-btn__spark {
    color: var(--tc-orange);
  }

  @media (prefers-reduced-motion: no-preference) {
    .tavsan-coffee-menu .tc-ask-btn__spark {
      animation: tc-spark 2.4s ease-in-out infinite;
    }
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

  /* ---------- Ürün kartı detayları ---------- */
  .tavsan-coffee-menu [data-mb-product-card] {
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--mb-border), 0 12px 28px -20px rgba(120, 60, 20, 0.45);
    border-color: transparent;
  }

  .tavsan-coffee-menu [data-mb-product-card] > button:first-child {
    margin: 0.5rem 0 0.5rem 0.5rem;
    border-radius: 0.95rem;
    overflow: hidden;
    background: var(--tc-tint);
  }

  .tavsan-coffee-menu [data-mb-product-card] > div > div:last-child > button {
    background: var(--tc-orange);
    box-shadow: 0 8px 18px -8px rgba(242, 113, 28, 0.8);
    transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
  }

  .tavsan-coffee-menu [data-mb-product-card] > div > div:last-child > button:hover:not(:disabled) {
    background: var(--tc-orange-strong);
    transform: scale(1.07);
    opacity: 1;
  }

  .tavsan-coffee-menu [data-mb-product-card] p[class*="uppercase"] {
    display: inline-flex;
    width: fit-content;
    margin-bottom: 0.35rem;
    padding: 0.15rem 0.5rem;
    border-radius: 9999px;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    letter-spacing: 0.08em;
  }

  /* ---------- Düzen ---------- */

  /* Kategori şeridi: kaydırınca navbar'ın altında sabit, kompakt. */
  .tavsan-coffee-menu [data-mb-rail-wrap] {
    position: sticky;
    top: 48px;
    z-index: 20;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    background: linear-gradient(180deg, rgba(255, 250, 245, 0.94) 0%, rgba(255, 250, 245, 0.86) 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(246, 228, 212, 0.9);
  }

  .tavsan-coffee-menu [data-mb-rail-wrap] [data-mb-rail-card] {
    width: 5.25rem;
    align-items: center;
    padding: 0.4rem 0.25rem 0.35rem;
    border-radius: 1.1rem;
  }

  .tavsan-coffee-menu [data-mb-rail-wrap] [data-mb-rail-card] > span:first-child {
    width: 3.25rem;
    height: 3.25rem;
    flex: none;
    border-radius: 9999px;
    background: var(--tc-tint);
  }

  .tavsan-coffee-menu [data-mb-rail-wrap] [data-mb-rail-card] > span:first-child > span[class*="right-1.5"] {
    top: 0;
    right: 0;
  }

  .tavsan-coffee-menu [data-mb-rail-wrap] [data-mb-rail-label] {
    margin-top: 0.3rem;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
    -webkit-line-clamp: 1;
  }

  /* Bölüm başlıkları: turuncu çizgili etiket. */
  .tavsan-coffee-menu [data-mb-section] {
    scroll-margin-top: 150px;
  }

  .tavsan-coffee-menu [data-mb-section-head] {
    position: relative;
    padding-left: 0.75rem;
  }

  .tavsan-coffee-menu [data-mb-section-head]::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.3em;
    bottom: 0.3em;
    width: 4px;
    border-radius: 9999px;
    background: linear-gradient(180deg, var(--tc-orange) 0%, #ffb27a 100%);
  }

  .tavsan-coffee-menu [data-mb-section-head] h2 {
    font-size: 1.2rem;
    font-weight: 800;
    letter-spacing: -0.01em;
  }

  .tavsan-coffee-menu [data-mb-section-head] button {
    padding: 0.25rem 0.6rem;
    border-radius: 9999px;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1px var(--tc-ring);
    transition: box-shadow 0.18s ease;
  }

  .tavsan-coffee-menu [data-mb-section-head] button:hover {
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
  }

  /* Navbar: sepet ve dil çipleri aynı dilde. */
  .tavsan-coffee-menu [data-mb-nav-cart],
  .tavsan-coffee-menu [data-mb-nav-menu] {
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1px var(--tc-ring);
    transition: box-shadow 0.18s ease, background-color 0.18s ease;
  }

  .tavsan-coffee-menu [data-mb-nav-cart]:hover,
  .tavsan-coffee-menu [data-mb-nav-menu]:hover {
    background: var(--tc-tint-strong);
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
  }

  .tavsan-coffee-menu [data-mb-nav-cart] > span {
    box-shadow: 0 0 0 2px #ffffff;
    background: var(--tc-orange);
  }

  @media (prefers-reduced-motion: no-preference) {
    .tavsan-coffee-menu [data-mb-nav-cart] > span {
      animation: tc-pop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    }
  }

  .tavsan-coffee-menu [data-mb-lang] button {
    border-radius: 9999px;
    color: var(--tc-orange-strong);
  }

  /* Hero adres satırı. */
  .tavsan-coffee-menu [data-mb-hero-meta] {
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1px var(--tc-ring);
    font-weight: 600;
    transition: box-shadow 0.18s ease;
  }

  .tavsan-coffee-menu [data-mb-hero-meta]:hover {
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
  }

  /* Geri butonu: hap. */
  .tavsan-coffee-menu [data-mb-view="product"] [data-mb-back] {
    padding: 0.4rem 0.85rem 0.4rem 0.6rem;
    border-radius: 9999px;
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    font-weight: 600;
    box-shadow: 0 0 0 1px var(--tc-ring);
  }

  .tavsan-coffee-menu [data-mb-view="category"] [data-mb-back] {
    background: var(--tc-tint);
    color: var(--tc-orange-strong);
    box-shadow: 0 0 0 1px var(--tc-ring);
  }

  .tavsan-coffee-menu [data-mb-back]:hover {
    box-shadow: 0 0 0 2px var(--tc-ring-strong);
  }

  /* Masaüstü: daha geniş sütun, iki sütunlu ürün listesi. */
  @media (min-width: 1024px) {
    .tavsan-coffee-menu .max-w-xl {
      max-width: 52rem;
    }

    .tavsan-coffee-menu [data-mb-view="home"] .grid.grid-cols-1,
    .tavsan-coffee-menu [data-mb-view="category"] .grid.grid-cols-1 {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .tavsan-coffee-menu [data-mb-view="product"] > .max-w-xl {
      max-width: 40rem;
    }
  }

  ${tavsanCoffeePanelStyles(TAVSAN_COFFEE_MASCOT, TAVSAN_COFFEE_BACKGROUND)}
`;

export const TAVSAN_COFFEE_CATEGORY_MARKS = MODERN_BISTRO_CATEGORY_MARKS;
