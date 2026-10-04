export type MenuAnalyticsEventType =
  | "MENU_OPEN"
  | "CATEGORY_VIEW"
  | "PRODUCT_VIEW"
  | "SERVES_FILTER"
  | "QR_SCAN"
  | "ADD_TO_CART"
  | "REMOVE_FROM_CART"
  | "CHECKOUT_START"
  | "ORDER_SUBMITTED";
export type MenuAnalyticsDeviceType = "MOBILE" | "TABLET" | "DESKTOP";

export type MenuAnalyticsEventItem = {
  type: MenuAnalyticsEventType;
  categoryId?: number;
  productId?: number;
  servesPeople?: number;
  sequence: number;
  occurredAt: string;
};

const SESSION_KEY_PREFIX = "algory_menu_sid_";
const SEQUENCE_KEY_PREFIX = "algory_menu_seq_";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const pendingRequests = new Map<string, Promise<void>>();

export function detectMenuDeviceType(): MenuAnalyticsDeviceType {
  if (typeof navigator === "undefined") {
    return "DESKTOP";
  }
  const ua = (navigator.userAgent || "").toLowerCase();
  const uaData = (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData;
  if (ua.includes("tablet") || ua.includes("ipad") || (ua.includes("android") && !ua.includes("mobile"))) {
    return "TABLET";
  }
  if (
    uaData?.mobile === true ||
    ua.includes("mobile") ||
    ua.includes("iphone") ||
    ua.includes("ipod") ||
    ua.includes("android")
  ) {
    return "MOBILE";
  }
  if (typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse) and (max-width: 1024px)").matches) {
    return "MOBILE";
  }
  return "DESKTOP";
}

function randomUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0;
    const value = char === "x" ? rand : (rand & 0x3) | 0x8;
    return value.toString(16);
  });
}

function isUuid(value: string | null): value is string {
  return value != null && UUID_PATTERN.test(value);
}

export function getOrCreateMenuSessionId(publicId: string): string {
  if (typeof window === "undefined") {
    return randomUuid();
  }
  const key = `${SESSION_KEY_PREFIX}${publicId}`;
  const existing = window.localStorage.getItem(key);
  if (isUuid(existing)) {
    return existing;
  }
  if (existing) window.localStorage.removeItem(key);
  const created = randomUuid();
  window.localStorage.setItem(key, created);
  return created;
}

export function nextMenuEventSequence(publicId: string): number {
  if (typeof window === "undefined") {
    return 1;
  }
  const key = `${SEQUENCE_KEY_PREFIX}${publicId}`;
  const current = Number.parseInt(window.localStorage.getItem(key) ?? "0", 10);
  const next = Number.isFinite(current) ? current + 1 : 1;
  window.localStorage.setItem(key, String(next));
  return next;
}

export function postMenuAnalyticsEvents(
  publicId: string,
  sessionId: string,
  events: MenuAnalyticsEventItem[],
  deviceType: MenuAnalyticsDeviceType = detectMenuDeviceType(),
): void {
  if (events.length === 0 || typeof window === "undefined" || !publicId) {
    return;
  }
  const payload = JSON.stringify({ sessionId, deviceType, events });
  const url = `/api/analytics/menu/${encodeURIComponent(publicId)}/events`;
  const clientUserAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const previous = pendingRequests.get(publicId) ?? Promise.resolve();
  const request = previous
    .catch(() => undefined)
    .then(() => fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(clientUserAgent ? { "X-Client-User-Agent": clientUserAgent } : {}),
      },
      body: payload,
      keepalive: true,
    }))
    .then(() => undefined);

  pendingRequests.set(publicId, request);
  void request.finally(() => {
    if (pendingRequests.get(publicId) === request) {
      pendingRequests.delete(publicId);
    }
  }).catch(() => undefined);
}

export function trackMenuAnalyticsEvent(
  publicId: string,
  type: MenuAnalyticsEventType,
  extras?: { categoryId?: number; productId?: number; servesPeople?: number },
): void {
  if (!publicId) {
    return;
  }
  const sessionId = getOrCreateMenuSessionId(publicId);
  postMenuAnalyticsEvents(publicId, sessionId, [
    {
      type,
      categoryId: extras?.categoryId,
      productId: extras?.productId,
      servesPeople: extras?.servesPeople,
      sequence: nextMenuEventSequence(publicId),
      occurredAt: new Date().toISOString(),
    },
  ]);
}
