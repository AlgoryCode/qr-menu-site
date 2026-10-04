"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";

import type { MenuProductApiItem } from "@/lib/api";
import {
  cartLineKey,
  productHasOptions,
  selectedOptionIdsFromSnapshot,
  type SelectedOrderOption,
} from "@/lib/product-options";
import {
  getCart,
  openTableSession,
  OrderingApiError,
  putCart,
  submitOrder as submitOrderApi,
  type OrderResponse,
} from "@/lib/ordering-api";
import { trackMenuAnalyticsEvent } from "@/lib/menu-analytics";

import { ProductOptionsSheet } from "./ProductOptionsSheet";

const SESSION_STORAGE_PREFIX = "algory_table_session:";

type LocalCartItem = {
  lineKey: string;
  productId: number;
  productName: string;
  unitPrice?: number | string;
  quantity: number;
  note?: string;
  currency?: string;
  selectedOptionIds: number[];
  selectedOptions?: SelectedOrderOption[];
};

export const TABLE_INACTIVE_MESSAGE = "Bu masa şu anda hizmet vermemektedir";

type OrderingContextValue = {
  publicId: string;
  hasTableSession: boolean;
  tableName: string | null;
  tableInactive: boolean;
  sessionToken: string | null;
  cart: OrderResponse | null;
  localItems: LocalCartItem[];
  cartCount: number;
  cartTotal: number;
  note: string;
  setNote: (note: string) => void;
  loading: boolean;
  submitting: boolean;
  error: string | null;
  beginAddProduct: (product: MenuProductApiItem, quantity?: number) => Promise<string | null>;
  addProduct: (
    product: MenuProductApiItem,
    quantity?: number,
    selectedOptionIds?: number[],
    lineNote?: string,
  ) => Promise<string | null>;
  updateQty: (lineKey: string, quantity: number) => Promise<void>;
  submitOrder: () => Promise<OrderResponse | null>;
  refreshCart: () => Promise<void>;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const OrderingContext = createContext<OrderingContextValue | null>(null);

function sessionStorageKey(publicId: string) {
  return `${SESSION_STORAGE_PREFIX}${publicId}`;
}

function toNumber(value: number | string | null | undefined): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value === "string") {
    const n = parseFloat(value);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

type OrderingProviderProps = {
  publicId: string;
  children: ReactNode;
};

export function OrderingProvider({ publicId, children }: OrderingProviderProps) {
  const searchParams = useSearchParams();
  const tableToken = searchParams.get("t")?.trim() || null;

  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [tableName, setTableName] = useState<string | null>(null);
  const [tableInactive, setTableInactive] = useState(false);
  const [cart, setCart] = useState<OrderResponse | null>(null);
  const [localItems, setLocalItems] = useState<LocalCartItem[]>([]);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [bootstrapped, setBootstrapped] = useState(false);
  const [optionsProduct, setOptionsProduct] = useState<MenuProductApiItem | null>(null);
  const [optionsOpen, setOptionsOpen] = useState(false);

  const markSessionError = useCallback((err: unknown) => {
    const message = err instanceof Error ? err.message : "Sipariş oturumu açılamadı";
    setError(message);
    setTableInactive(message === TABLE_INACTIVE_MESSAGE);
  }, []);

  const syncLocalFromCart = useCallback((order: OrderResponse | null) => {
    const items = (order?.items ?? []).map((item) => {
      const selectedOptions = item.selectedOptions ?? [];
      const selectedOptionIds = selectedOptionIdsFromSnapshot(selectedOptions);
      return {
        lineKey: cartLineKey(item.productId, selectedOptionIds),
        productId: item.productId,
        productName: item.productName || `#${item.productId}`,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
        note: item.note ?? undefined,
        currency: order?.currency ?? undefined,
        selectedOptionIds,
        selectedOptions,
      };
    });
    setLocalItems(items);
    setNote(order?.note ?? "");
  }, []);

  const persistSession = useCallback(
    (session: { sessionToken: string; tableName?: string | null; tableId?: number; expiresAt?: string | null }) => {
      if (typeof window === "undefined") return;
      sessionStorage.setItem(
        sessionStorageKey(publicId),
        JSON.stringify({
          sessionToken: session.sessionToken,
          tableName: session.tableName,
          tableId: session.tableId,
          expiresAt: session.expiresAt,
          tableToken: tableToken,
        }),
      );
    },
    [publicId, tableToken],
  );

  const ensureSession = useCallback(async () => {
    try {
      const session = await openTableSession(publicId, tableToken);
      setSessionToken(session.sessionToken);
      setTableName(session.tableName);
      setTableInactive(false);
      persistSession(session);
      return session.sessionToken;
    } catch (err) {
      markSessionError(err);
      throw err;
    }
  }, [markSessionError, persistSession, publicId, tableToken]);

  const refreshCart = useCallback(async () => {
    if (!sessionToken) return;
    try {
      const next = await getCart(publicId, sessionToken);
      setCart(next);
      syncLocalFromCart(next);
    } catch {
      /* ignore */
    }
  }, [publicId, sessionToken, syncLocalFromCart]);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      setLoading(true);
      setError(null);
      setTableInactive(false);
      try {
        if (tableToken) {
          try {
            const session = await openTableSession(publicId, tableToken);
            if (cancelled) return;
            setSessionToken(session.sessionToken);
            setTableName(session.tableName);
            persistSession(session);
            const next = await getCart(publicId, session.sessionToken);
            if (!cancelled) {
              setCart(next);
              syncLocalFromCart(next);
            }
          } catch (err) {
            if (typeof window !== "undefined") {
              sessionStorage.removeItem(sessionStorageKey(publicId));
            }
            if (!cancelled) markSessionError(err);
          }
          return;
        }

        if (typeof window !== "undefined") {
          const raw = sessionStorage.getItem(sessionStorageKey(publicId));
          if (raw) {
            try {
              const parsed = JSON.parse(raw) as {
                sessionToken?: string;
                tableName?: string;
                tableToken?: string | null;
              };
              if (parsed.sessionToken && !parsed.tableToken) {
                setSessionToken(parsed.sessionToken);
                setTableName(parsed.tableName ?? null);
                const next = await getCart(publicId, parsed.sessionToken);
                if (!cancelled) {
                  setCart(next);
                  syncLocalFromCart(next);
                }
                return;
              }
            } catch {
              sessionStorage.removeItem(sessionStorageKey(publicId));
            }
          }
        }
      } catch (err) {
        if (!cancelled) markSessionError(err);
      } finally {
        if (!cancelled) {
          setLoading(false);
          setBootstrapped(true);
        }
      }
    }

    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, [markSessionError, persistSession, publicId, syncLocalFromCart, tableToken]);

  const persistCart = useCallback(
    async (items: LocalCartItem[], nextNote: string, token: string) => {
      const payload = {
        items: items
          .filter((item) => item.quantity > 0)
          .map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            ...(item.note ? { note: item.note } : {}),
            ...(item.selectedOptionIds.length
              ? { selectedOptionIds: item.selectedOptionIds }
              : {}),
          })),
        ...(nextNote.trim() ? { note: nextNote.trim() } : {}),
      };
      const next = await putCart(publicId, token, payload);
      setCart(next);
      syncLocalFromCart(next);
      return next;
    },
    [publicId, syncLocalFromCart],
  );

  const addProduct = useCallback(
    async (
      product: MenuProductApiItem,
      quantity = 1,
      selectedOptionIds: number[] = [],
      lineNote?: string,
    ): Promise<string | null> => {
      setError(null);
      if (!Number.isFinite(product.productId) || product.productId <= 0) {
        const message = "Ürün bilgisi eksik";
        setError(message);
        return message;
      }

      let token = sessionToken;
      if (!token) {
        try {
          token = await ensureSession();
        } catch (err) {
          const message = err instanceof Error ? err.message : "Sipariş oturumu açılamadı";
          setError(message);
          return message;
        }
      }

      const key = cartLineKey(product.productId, selectedOptionIds);
      const existing = localItems.find((item) => item.lineKey === key);
      const nextItems = existing
        ? localItems.map((item) =>
            item.lineKey === key
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                  ...(lineNote ? { note: lineNote } : {}),
                }
              : item,
          )
        : [
            ...localItems,
            {
              lineKey: key,
              productId: product.productId,
              productName: product.name,
              unitPrice: product.price,
              quantity,
              currency: product.currency,
              selectedOptionIds,
              note: lineNote,
            },
          ];

      const persistWithToken = async (activeToken: string) => {
        await persistCart(nextItems, note, activeToken);
      };

      try {
        await persistWithToken(token);
        trackMenuAnalyticsEvent(publicId, "ADD_TO_CART", { productId: product.productId });
        return null;
      } catch (err) {
        const expired =
          err instanceof OrderingApiError && (err.status === 401 || err.status === 403);
        if (expired) {
          try {
            token = await ensureSession();
            await persistWithToken(token);
            return null;
          } catch (retryErr) {
            const message =
              retryErr instanceof Error ? retryErr.message : "Sepete eklenemedi";
            setError(message);
            await refreshCart();
            return message;
          }
        }
        const message = err instanceof Error ? err.message : "Sepete eklenemedi";
        setError(message);
        await refreshCart();
        return message;
      }
    },
    [ensureSession, localItems, note, persistCart, publicId, refreshCart, sessionToken],
  );

  const beginAddProduct = useCallback(
    async (product: MenuProductApiItem, quantity = 1): Promise<string | null> => {
      if (productHasOptions(product)) {
        setOptionsProduct(product);
        setOptionsOpen(true);
        return null;
      }
      const failure = await addProduct(product, quantity);
      if (!failure) setCartOpen(true);
      return failure;
    },
    [addProduct],
  );

  const updateQty = useCallback(
    async (lineKey: string, quantity: number) => {
      let token = sessionToken;
      if (!token) {
        try {
          token = await ensureSession();
        } catch {
          return;
        }
      }
      const nextItems =
        quantity <= 0
          ? localItems.filter((item) => item.lineKey !== lineKey)
          : localItems.map((item) =>
              item.lineKey === lineKey ? { ...item, quantity } : item,
            );
      setLocalItems(nextItems);
      try {
        await persistCart(nextItems, note, token);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Sepet güncellenemedi");
        await refreshCart();
      }
    },
    [ensureSession, localItems, note, persistCart, refreshCart, sessionToken],
  );

  const submitOrder = useCallback(async () => {
    setSubmitting(true);
    setError(null);
    try {
      let token = sessionToken;
      if (!token) {
        token = await ensureSession();
      }
      if (localItems.length > 0) {
        await persistCart(localItems, note, token);
      }
      const order = await submitOrderApi(publicId, token);
      setCart(null);
      setLocalItems([]);
      setNote("");
      return order;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sipariş gönderilemedi");
      return null;
    } finally {
      setSubmitting(false);
    }
  }, [ensureSession, localItems, note, persistCart, publicId, sessionToken]);

  const cartCount = useMemo(
    () => localItems.reduce((sum, item) => sum + item.quantity, 0),
    [localItems],
  );

  const cartTotal = useMemo(() => {
    if (cart?.totalAmount != null) return toNumber(cart.totalAmount);
    return localItems.reduce(
      (sum, item) => sum + toNumber(item.unitPrice) * item.quantity,
      0,
    );
  }, [cart, localItems]);

  const value = useMemo<OrderingContextValue>(
    () => ({
      publicId,
      hasTableSession: Boolean(sessionToken) && bootstrapped,
      tableName,
      tableInactive,
      sessionToken,
      cart,
      localItems,
      cartCount,
      cartTotal,
      note,
      setNote,
      loading,
      submitting,
      error,
      beginAddProduct,
      addProduct,
      updateQty,
      submitOrder,
      refreshCart,
      cartOpen,
      setCartOpen,
    }),
    [
      addProduct,
      beginAddProduct,
      bootstrapped,
      cart,
      cartCount,
      cartOpen,
      cartTotal,
      error,
      loading,
      localItems,
      publicId,
      note,
      refreshCart,
      sessionToken,
      submitOrder,
      submitting,
      tableInactive,
      tableName,
      updateQty,
    ],
  );

  return (
    <OrderingContext.Provider value={value}>
      {children}
      <ProductOptionsSheet
        product={optionsProduct}
        open={optionsOpen}
        onOpenChange={(open) => {
          setOptionsOpen(open);
          if (!open) setOptionsProduct(null);
        }}
        onConfirm={async ({ selectedOptionIds, quantity, note: lineNote }) => {
          if (!optionsProduct) return "Ürün bulunamadı";
          const failure = await addProduct(
            optionsProduct,
            quantity,
            selectedOptionIds,
            lineNote,
          );
          if (!failure) setCartOpen(true);
          return failure;
        }}
      />
    </OrderingContext.Provider>
  );
}

export function useOrdering(): OrderingContextValue {
  const ctx = useContext(OrderingContext);
  if (!ctx) {
    throw new Error("useOrdering must be used within OrderingProvider");
  }
  return ctx;
}

export function useOrderingOptional(): OrderingContextValue | null {
  return useContext(OrderingContext);
}
