"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, UserRound, UtensilsCrossed, X } from "lucide-react";

import type { MenuProfileApiItem } from "@/lib/api";
import { MenuLanguagePicker } from "@/themes/shared/MenuLanguagePicker";
import { useCustomerAccountUi } from "@/themes/shared/CustomerAccountMenu";
import { useMenuLocale } from "@/themes/shared/menu-locale";
import { useOrderingOptional } from "@/themes/shared/ordering-context";
import { TableBadge } from "@/themes/shared/TableBadge";
import { usePublicMenuTheme } from "@/themes/shared/public-menu-theme";
import { MaisonNoirChefNavButton } from "@/themes/free/maison-noir/ChefNavButton";
import { resolveMenuLogoUrl } from "@/lib/menu-assets";
import { TavsanMascot } from "@/themes/premium/tavsan-coffee/Mascot";

type ModernBistroNavbarProps = {
  menu: Pick<
    MenuProfileApiItem,
    "publicId" | "chefName" | "chefDisplayName" | "chefAvatarUrl" | "businessName" | "logoUrl"
  >;
};

export function ModernBistroNavbar({ menu }: ModernBistroNavbarProps) {
  const ordering = useOrderingOptional();
  const account = useCustomerAccountUi();
  const { t } = useMenuLocale();
  const theme = usePublicMenuTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeDrawer = () => setOpen(false);

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            data-mb-drawer-backdrop=""
            className="fixed inset-0 top-12 z-30 bg-black/15"
            aria-label={t.closeMenu}
            onClick={closeDrawer}
          />
        ) : null}
      </AnimatePresence>

      <div className="sticky top-0 z-40">
        <header className="mb-solid-nav border-b">
          <div className="relative flex h-12 items-center justify-between px-4 sm:px-6">
            {theme.floatingChef ? (
              ordering?.tableName ? (
                <div data-tc-table="" className="relative z-10" title={`${t.tableLabel}: ${ordering.tableName}`}>
                  <span data-tc-table-icon="" aria-hidden>
                    <UtensilsCrossed className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <span data-tc-table-text="">
                    <span data-tc-table-label="">
                      <span data-tc-table-dot="" aria-hidden />
                      {t.tableLabel}
                    </span>
                    <span data-tc-table-no="">{shortTableName(ordering.tableName)}</span>
                  </span>
                </div>
              ) : (
                <NavBrand businessName={menu.businessName} logoUrl={menu.logoUrl} />
              )
            ) : (
            <div className="relative z-10 min-w-0 shrink-0">
              <MaisonNoirChefNavButton
                publicId={menu.publicId ?? ""}
                chefName={menu.chefName}
                chefDisplayName={menu.chefDisplayName}
                chefAvatarUrl={menu.chefAvatarUrl}
              />
            </div>
            )}

            {theme.floatingChef ? (
              <div className="relative z-10 flex shrink-0 items-center justify-end gap-1.5">
                <div data-tc-actions="">
                  <span data-mb-lang="" className="contents">
                    <MenuLanguagePicker variant="minimal" />
                  </span>
                  {ordering ? (
                    <button
                      type="button"
                      data-mb-nav-cart=""
                      data-has-items={ordering.cartCount > 0 ? "true" : "false"}
                      onClick={() => ordering.setCartOpen(true)}
                      aria-label={t.cart}
                    >
                      <ShoppingBag className="h-[1.05rem] w-[1.05rem]" strokeWidth={2} />
                      {ordering.cartCount > 0 ? (
                        <span key={ordering.cartCount} data-tc-badge="">
                          {ordering.cartCount > 99 ? "99+" : ordering.cartCount}
                        </span>
                      ) : null}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-mb-nav-menu=""
                    data-open={open ? "true" : "false"}
                    onClick={() => setOpen((value) => !value)}
                    aria-label={open ? t.closeMenu : t.openMenu}
                    aria-expanded={open}
                  >
                    {open ? (
                      <X className="h-[1.05rem] w-[1.05rem]" strokeWidth={2} />
                    ) : (
                      <Menu className="h-[1.05rem] w-[1.05rem]" strokeWidth={2} />
                    )}
                  </button>
                </div>
              </div>
            ) : (
            <div className="relative z-10 flex shrink-0 items-center justify-end gap-0.5">
              <TableBadge variant="inline" className="mr-0.5 text-[var(--mb-muted)]" />
              <span data-mb-lang="" className="contents">
                <MenuLanguagePicker variant="minimal" />
              </span>
              {theme.navCart && ordering ? (
                <button
                  type="button"
                  data-mb-nav-cart=""
                  onClick={() => ordering.setCartOpen(true)}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--mb-fg)] transition-colors hover:bg-[var(--mb-muted-surface)]"
                  aria-label={t.cart}
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.9} />
                  {ordering.cartCount > 0 ? (
                    <span className="absolute -right-0.5 -top-0.5 flex h-[1.1rem] min-w-[1.1rem] items-center justify-center rounded-full bg-[var(--mb-primary)] px-1 text-[10px] font-bold leading-none text-[var(--mb-primary-fg)]">
                      {ordering.cartCount > 99 ? "99+" : ordering.cartCount}
                    </span>
                  ) : null}
                </button>
              ) : null}
              <button
                type="button"
                data-mb-nav-menu=""
                onClick={() => setOpen((value) => !value)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--mb-fg)] transition-colors hover:bg-[var(--mb-muted-surface)]"
                aria-label={open ? t.closeMenu : t.openMenu}
                aria-expanded={open}
              >
                {open ? (
                  <X className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Menu className="h-4 w-4" strokeWidth={1.75} />
                )}
              </button>
            </div>
            )}
          </div>
        </header>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-b border-[var(--mb-border)] bg-[var(--mb-surface)]"
              aria-label={t.menuPanel}
            >
              <div className="space-y-1 px-4 py-3 sm:px-6">
                {ordering && !theme.navCart ? (
                  <DrawerRow
                    icon={ShoppingBag}
                    label={t.cart}
                    badge={ordering.cartCount > 0 ? ordering.cartCount : undefined}
                    onClick={() => {
                      ordering.setCartOpen(true);
                      closeDrawer();
                    }}
                  />
                ) : null}

                {account ? (
                  account.profile ? (
                    <DrawerRow
                      icon={UserRound}
                      label={t.account}
                      onClick={() => {
                        account.openAccount();
                        closeDrawer();
                      }}
                    />
                  ) : (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          account.openAuth("login");
                          closeDrawer();
                        }}
                        className="rounded-xl border border-[var(--mb-primary)] px-3 py-2.5 text-sm font-semibold text-[var(--mb-primary)] transition-colors hover:bg-[var(--mb-primary)] hover:text-[var(--mb-primary-fg)]"
                      >
                        {t.login}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          account.openAuth("register");
                          closeDrawer();
                        }}
                        className="rounded-xl border border-[var(--mb-border)] px-3 py-2.5 text-sm font-semibold text-[var(--mb-fg)] transition-colors hover:bg-[var(--mb-muted-surface)]"
                      >
                        {t.register}
                      </button>
                    </div>
                  )
                ) : null}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}

function DrawerRow({
  icon: Icon,
  label,
  badge,
  onClick,
}: {
  icon: typeof ShoppingBag;
  label: string;
  badge?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-[var(--mb-muted-surface)]"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--mb-muted-surface)] text-[var(--mb-fg)]">
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <span className="text-sm font-semibold text-[var(--mb-fg)]">{label}</span>
      </span>
      {badge != null && badge > 0 ? (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--mb-primary)] px-1.5 text-[10px] font-semibold text-[var(--mb-primary-fg)]">
          {badge > 99 ? "99+" : badge}
        </span>
      ) : null}
    </button>
  );
}

function NavBrand({ businessName, logoUrl }: { businessName?: string | null; logoUrl?: string | null }) {
  const src = resolveMenuLogoUrl(logoUrl);
  const name = businessName?.trim() ?? "";
  return (
    <button
      type="button"
      data-tc-brand=""
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="relative z-10 flex min-w-0 items-center gap-2"
      aria-label={name || undefined}
    >
      {src ? (
        <img src={src} alt="" data-tc-brand-logo="" />
      ) : (
        <TavsanMascot className="h-9 w-9" />
      )}
    </button>
  );
}

/** Sağ altta yüzen "Bana Sor". Sütunun backdrop-filter'ı fixed'i bozmasın diye body'ye portal. */
export function ModernBistroFloatingChef({
  menu,
  rootClassName,
}: {
  menu: Pick<MenuProfileApiItem, "publicId" | "chefName" | "chefDisplayName" | "chefAvatarUrl">;
  rootClassName: string;
}) {
  const ordering = useOrderingOptional();
  const [mounted, setMounted] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    setMounted(true);
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setCompact(y > 240 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className={`${rootClassName} tc-fab-root`}>
      <div
        data-tc-fab=""
        data-compact={compact ? "true" : "false"}
        data-lifted={ordering && ordering.cartCount > 0 ? "true" : "false"}
      >
        <MaisonNoirChefNavButton
          publicId={menu.publicId ?? ""}
          chefName={menu.chefName}
          chefDisplayName={menu.chefDisplayName}
          chefAvatarUrl={menu.chefAvatarUrl}
        />
      </div>
    </div>,
    document.body,
  );
}

/** "Masa 10" / "masa-1" → "10" / "1"; başka adlar olduğu gibi. */
function shortTableName(name: string) {
  const trimmed = name.trim();
  const match = /^masa[\s\-_:#.]*(.+)$/i.exec(trimmed);
  return match?.[1]?.trim() || trimmed;
}
