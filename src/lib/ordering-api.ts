export type TableSessionResponse = {
  sessionToken: string;
  tableId: number;
  menuId: number;
  tableName: string;
  expiresAt?: string | null;
};

export type OrderItemResponse = {
  id?: number;
  productId: number;
  productName?: string;
  unitPrice?: number | string;
  quantity: number;
  note?: string | null;
  lineTotal?: number | string;
  selectedOptions?: Array<{
    groupId?: number;
    groupName?: string;
    optionId?: number;
    optionName?: string;
    priceDelta?: number | string;
  }>;
};

export type OrderStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "CONFIRMED"
  | "PREPARING"
  | "READY"
  | "SERVED"
  | "REJECTED"
  | "CANCELLED"
  | string;

export type StampCardProgress = {
  campaignId: number;
  campaignName: string;
  currentQuantity: number;
  requiredQuantity: number;
  earned: boolean;
};

export type OrderCampaignSummary = {
  campaignProductCount?: number;
  guestOrder?: boolean;
  rewardEligible?: boolean;
  hint?: string | null;
  stampCardProgress?: StampCardProgress[];
};

export type OrderResponse = {
  id: number;
  menuId?: number;
  tableId?: number;
  tableName?: string | null;
  tableSessionId?: string | null;
  customerId?: number | null;
  customerName?: string | null;
  customerEmail?: string | null;
  orderSource?: "QR" | "WAITER" | "UBER_EATS" | "STORE" | "ONLINE" | "YEMEKSEPETI" | string | null;
  externalOrderId?: string | null;
  orderNumber?: string | null;
  customerPhone?: string | null;
  deliveryType?: string | null;
  deliveryAddress?: string | null;
  status: OrderStatus;
  totalAmount?: number | string | null;
  currency?: string | null;
  note?: string | null;
  waiterId?: number | null;
  waiterName?: string | null;
  waiterNote?: string | null;
  kitchenNote?: string | null;
  billId?: number | null;
  tipAmount?: number | string | null;
  commissionAmount?: number | string | null;
  items?: OrderItemResponse[];
  submittedAt?: string | null;
  confirmedAt?: string | null;
  preparedAt?: string | null;
  readyAt?: string | null;
  servedAt?: string | null;
  rejectedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  campaignSummary?: OrderCampaignSummary | null;
};

export type CartItemRequest = {
  productId: number;
  quantity: number;
  note?: string;
  selectedOptionIds?: number[];
};

export type UpdateCartRequest = {
  items: CartItemRequest[];
  note?: string;
};

async function parseJson<T>(response: Response): Promise<T> {
  const text = await response.text();
  if (!text) return {} as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return {} as T;
  }
}

export class OrderingApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function sessionHeaders(sessionToken: string): HeadersInit {
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Table-Session": sessionToken,
  };
}

export async function openTableSession(
  identifier: string,
  tableToken?: string | null,
): Promise<TableSessionResponse> {
  const response = await fetch(`/api/menu/public/${encodeURIComponent(identifier)}/table-session`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(tableToken ? { tableToken } : {}),
  });
  const data = await parseJson<TableSessionResponse & { message?: string }>(response);
  if (!response.ok) {
    throw new OrderingApiError(response.status, data.message || "Masa oturumu açılamadı");
  }
  return data;
}

export async function getCart(identifier: string, sessionToken: string): Promise<OrderResponse> {
  const response = await fetch(`/api/menu/public/${encodeURIComponent(identifier)}/cart`, {
    method: "GET",
    headers: sessionHeaders(sessionToken),
  });
  const data = await parseJson<OrderResponse & { message?: string }>(response);
  if (!response.ok) {
    throw new OrderingApiError(response.status, data.message || "Sepet alınamadı");
  }
  return data;
}

export async function putCart(
  identifier: string,
  sessionToken: string,
  payload: UpdateCartRequest,
): Promise<OrderResponse> {
  const { getOrCreateMenuSessionId, trackMenuAnalyticsEvent } = await import("@/lib/menu-analytics");
  const analyticsSessionId = getOrCreateMenuSessionId(identifier);
  for (const item of payload.items ?? []) {
    trackMenuAnalyticsEvent(identifier, "ADD_TO_CART", { productId: item.productId });
  }
  const response = await fetch(`/api/menu/public/${encodeURIComponent(identifier)}/cart`, {
    method: "PUT",
    headers: {
      ...sessionHeaders(sessionToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...payload, analyticsSessionId }),
  });
  const data = await parseJson<OrderResponse & { message?: string }>(response);
  if (!response.ok) {
    throw new OrderingApiError(response.status, data.message || "Sepet güncellenemedi");
  }
  return data;
}

export async function submitOrder(
  identifier: string,
  sessionToken: string,
): Promise<OrderResponse> {
  const { getOrCreateMenuSessionId, trackMenuAnalyticsEvent } = await import("@/lib/menu-analytics");
  const analyticsSessionId = getOrCreateMenuSessionId(identifier);
  trackMenuAnalyticsEvent(identifier, "CHECKOUT_START");
  const response = await fetch(
    `/api/menu/public/${encodeURIComponent(identifier)}/orders/submit`,
    {
      method: "POST",
      headers: {
        ...sessionHeaders(sessionToken),
        "Content-Type": "application/json",
      },
      credentials: "same-origin",
      body: JSON.stringify({ analyticsSessionId }),
    },
  );
  const data = await parseJson<OrderResponse & { message?: string }>(response);
  if (!response.ok) {
    throw new OrderingApiError(response.status, data.message || "Sipariş gönderilemedi");
  }
  trackMenuAnalyticsEvent(identifier, "ORDER_SUBMITTED");
  return data;
}

export async function getOrder(
  identifier: string,
  sessionToken: string,
  orderId: number | string,
): Promise<OrderResponse> {
  const response = await fetch(
    `/api/menu/public/${encodeURIComponent(identifier)}/orders/${encodeURIComponent(String(orderId))}`,
    {
      method: "GET",
      headers: sessionHeaders(sessionToken),
    },
  );
  const data = await parseJson<OrderResponse & { message?: string }>(response);
  if (!response.ok) {
    throw new OrderingApiError(response.status, data.message || "Sipariş alınamadı");
  }
  return data;
}

export async function getCustomerOrders(publicId: string): Promise<OrderResponse[]> {
  const response = await fetch(`/api/customer/orders?publicId=${encodeURIComponent(publicId)}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    credentials: "same-origin",
  });
  const data = await parseJson<OrderResponse[] | { message?: string }>(response);
  if (!response.ok) {
    const message =
      data && typeof data === "object" && !Array.isArray(data) && "message" in data
        ? String(data.message)
        : "Siparişler alınamadı";
    throw new OrderingApiError(response.status, message);
  }
  return Array.isArray(data) ? data : [];
}

export async function getCustomerOrder(orderId: number | string): Promise<OrderResponse> {
  const response = await fetch(`/api/customer/orders/${encodeURIComponent(String(orderId))}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    credentials: "same-origin",
  });
  const data = await parseJson<OrderResponse & { message?: string }>(response);
  if (!response.ok) {
    throw new OrderingApiError(response.status, data.message || "Sipariş alınamadı");
  }
  return data;
}
