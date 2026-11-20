/**
 * Public device QR page ("Oyun & Cihaz Takip" add-on): response parsing and pure display helpers.
 * Backend: GET /api/v1/menu/public/devices/{token}, POST .../{token}/extension-request.
 */

export type DeviceStatus = "FREE" | "BUSY" | "PAUSED" | "MAINTENANCE";

export interface DeviceSessionItem {
  name: string;
  quantity: number;
  lineTotal: number | null;
}

export interface DeviceSession {
  startedAt: string | null;
  playedSeconds: number;
  plannedMinutes: number | null;
  remainingSeconds: number | null;
  paused: boolean;
  packageName: string | null;
  gameName: string | null;
  hourlyRate: number | null;
  timeAmount: number | null;
  itemsAmount: number | null;
  amount: number | null;
  items: DeviceSessionItem[];
  extensionRequestMinutes: number | null;
  extensionRequestedAt: string | null;
}

export interface PublicDevice {
  deviceName: string;
  deviceType: string | null;
  branchName: string | null;
  status: DeviceStatus;
  hourlyRate: number | null;
  games: string[];
  session: DeviceSession | null;
  serverTime: string | null;
}

export const EXTENSION_MINUTE_OPTIONS = [15, 30, 60] as const;

/** Device tokens are opaque keys; anything else never reaches the backend. */
export function isValidDeviceToken(token: string | null | undefined): token is string {
  return typeof token === "string" && /^[A-Za-z0-9_-]{1,128}$/.test(token);
}

/** Amounts arrive as numbers or decimal strings (BigDecimal). */
export function toAmount(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value.trim());
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function toInt(value: unknown): number | null {
  const n = toAmount(value);
  return n == null ? null : Math.trunc(n);
}

function toText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

const STATUSES: readonly DeviceStatus[] = ["FREE", "BUSY", "PAUSED", "MAINTENANCE"];

function parseSession(raw: unknown): DeviceSession | null {
  const s = asRecord(raw);
  if (!s) return null;
  const items = Array.isArray(s.items)
    ? s.items
        .map(asRecord)
        .filter((item): item is Record<string, unknown> => item != null)
        .map((item) => ({
          name: toText(item.name) ?? "Ürün",
          quantity: toInt(item.quantity) ?? 1,
          lineTotal: toAmount(item.lineTotal),
        }))
    : [];
  return {
    startedAt: toText(s.startedAt),
    playedSeconds: Math.max(0, toInt(s.playedSeconds) ?? 0),
    plannedMinutes: toInt(s.plannedMinutes),
    remainingSeconds: toInt(s.remainingSeconds),
    paused: s.paused === true,
    packageName: toText(s.packageName),
    gameName: toText(s.gameName),
    hourlyRate: toAmount(s.hourlyRate),
    timeAmount: toAmount(s.timeAmount),
    itemsAmount: toAmount(s.itemsAmount),
    amount: toAmount(s.amount),
    items,
    extensionRequestMinutes: toInt(s.extensionRequestMinutes),
    extensionRequestedAt: toText(s.extensionRequestedAt),
  };
}

export function parsePublicDevice(raw: unknown): PublicDevice | null {
  const d = asRecord(raw);
  if (!d) return null;
  const rawStatus = typeof d.status === "string" ? d.status.toUpperCase() : "";
  const session = parseSession(d.session);
  const status: DeviceStatus = (STATUSES as readonly string[]).includes(rawStatus)
    ? (rawStatus as DeviceStatus)
    : session
      ? "BUSY"
      : "FREE";
  return {
    deviceName: toText(d.deviceName) ?? "Cihaz",
    deviceType: toText(d.deviceType),
    branchName: toText(d.branchName),
    status,
    hourlyRate: toAmount(d.hourlyRate),
    games: Array.isArray(d.games)
      ? d.games.map(toText).filter((g): g is string => g != null)
      : [],
    session,
    serverTime: toText(d.serverTime),
  };
}

/** Whole seconds elapsed since the snapshot was fetched, never negative. */
export function secondsSince(fetchedAtMs: number, nowMs: number): number {
  return Math.max(0, Math.floor((nowMs - fetchedAtMs) / 1000));
}

/** Played seconds right now: the server snapshot plus local elapsed time, frozen while paused. */
export function livePlayedSeconds(
  playedSeconds: number,
  paused: boolean,
  fetchedAtMs: number,
  nowMs: number,
): number {
  return paused ? playedSeconds : playedSeconds + secondsSince(fetchedAtMs, nowMs);
}

/** Remaining seconds right now (negative once over time); null without a planned duration. */
export function liveRemainingSeconds(
  remainingSeconds: number | null,
  paused: boolean,
  fetchedAtMs: number,
  nowMs: number,
): number | null {
  if (remainingSeconds == null) return null;
  return paused ? remainingSeconds : remainingSeconds - secondsSince(fetchedAtMs, nowMs);
}

const pad2 = (n: number) => String(n).padStart(2, "0");

/** "05:09" under an hour, "1:05:09" above; negative values get a leading "-". */
export function formatTimer(totalSeconds: number): string {
  const sign = totalSeconds < 0 ? "-" : "";
  const abs = Math.floor(Math.abs(totalSeconds));
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  const s = abs % 60;
  return h > 0 ? `${sign}${h}:${pad2(m)}:${pad2(s)}` : `${sign}${pad2(m)}:${pad2(s)}`;
}

/** "45 dk", "1 sa", "1 sa 30 dk". */
export function formatMinutes(minutes: number): string {
  const total = Math.max(0, Math.round(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} dk`;
  return m === 0 ? `${h} sa` : `${h} sa ${m} dk`;
}

/** "14:05" from an Istanbul-local ISO timestamp without zone; read as-is, no timezone shift. */
export function formatLocalClock(isoLocal: string | null | undefined): string | null {
  if (!isoLocal) return null;
  const match = isoLocal.match(/T(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : null;
}

const tryFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatTry(amount: number | null | undefined): string {
  if (amount == null || !Number.isFinite(amount)) return "-";
  return tryFormatter.format(amount);
}

const DEVICE_TYPE_LABELS: Record<string, string> = {
  PLAYSTATION: "PlayStation",
  PS: "PlayStation",
  XBOX: "Xbox",
  NINTENDO: "Nintendo",
  PC: "Bilgisayar",
  COMPUTER: "Bilgisayar",
  VR: "VR",
  SIMULATOR: "Simülatör",
  BILLIARDS: "Bilardo",
  TABLE: "Masa",
  OTHER: "Cihaz",
};

export function deviceTypeLabel(type: string | null | undefined): string | null {
  if (!type) return null;
  const key = type.toUpperCase();
  if (DEVICE_TYPE_LABELS[key]) return DEVICE_TYPE_LABELS[key];
  return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase().replace(/_/g, " ");
}
