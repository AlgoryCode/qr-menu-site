export type StaffApp = "waiter" | "kitchen" | "courier";

export type StaffRole = "WAITER" | "KITCHEN" | "COURIER";

export type WaiterAuthResult = {
  accessToken?: string;
  refreshToken?: string;
  waiterId?: number;
  branchId?: number;
  displayName?: string;
  staffRole?: StaffRole;
  message?: string;
};

export const STAFF_APP_HEADER = "x-staff-app";

const STAFF_ROLE_LABEL: Record<StaffRole, string> = {
  WAITER: "Garson",
  KITCHEN: "Mutfak",
  COURIER: "Kurye",
};

export class WaiterApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function currentStaffApp(): StaffApp {
  if (typeof window === "undefined") return "waiter";
  if (window.location.pathname.startsWith("/mutfak")) return "kitchen";
  if (window.location.pathname.startsWith("/kurye")) return "courier";
  return "waiter";
}

function withStaffAppHeaders(init?: RequestInit, app?: StaffApp): RequestInit {
  const headers = new Headers(init?.headers);
  headers.set(STAFF_APP_HEADER, app ?? currentStaffApp());
  return { ...init, headers };
}

async function parseJson<T>(response: Response): Promise<T> {
  const text = await response.text();
  if (!text) return {} as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return {} as T;
  }
}

export function parseStaffRole(value: unknown): StaffRole {
  const raw = typeof value === "string" ? value.trim().toUpperCase() : "";
  if (raw === "KITCHEN") return "KITCHEN";
  if (raw === "COURIER") return "COURIER";
  return "WAITER";
}

export function isKitchenRole(staffRole?: StaffRole | null): boolean {
  return staffRole === "KITCHEN";
}

export function isCourierRole(staffRole?: StaffRole | null): boolean {
  return staffRole === "COURIER";
}

export function isWaiterRole(staffRole?: StaffRole | null): boolean {
  return !isKitchenRole(staffRole) && !isCourierRole(staffRole);
}

export function staffRoleMatchesApp(
  staffRole: StaffRole | null | undefined,
  expected: StaffRole,
): boolean {
  if (expected === "KITCHEN") return isKitchenRole(staffRole);
  if (expected === "COURIER") return isCourierRole(staffRole);
  return isWaiterRole(staffRole);
}

export function staffAppMismatchMessage(expected: StaffRole, actual?: StaffRole | null): string {
  if (actual && actual !== expected) {
    const label = STAFF_ROLE_LABEL[actual].toLocaleLowerCase("tr-TR");
    return `Bu hesap ${label} içindir. ${STAFF_ROLE_LABEL[actual]} girişini kullanın.`;
  }
  if (expected === "KITCHEN") return "Bu hesap garson içindir. Garson girişini kullanın.";
  if (expected === "COURIER") {
    return "Bu hesap kurye için değil. Kendi uygulamanızın girişini kullanın.";
  }
  return "Bu hesap mutfak içindir. Mutfak girişini kullanın.";
}

export async function waiterLogin(payload: {
  username: string;
  password: string;
  app?: StaffApp;
}): Promise<WaiterAuthResult> {
  const app = payload.app ?? currentStaffApp();
  const response = await fetch(
    "/api/waiter/auth/login",
    withStaffAppHeaders(
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          username: payload.username,
          password: payload.password,
          app,
        }),
      },
      app,
    ),
  );
  const data = await parseJson<WaiterAuthResult & { message?: string }>(response);
  if (!response.ok) {
    throw new WaiterApiError(response.status, data.message || "Giriş başarısız");
  }
  return data;
}
