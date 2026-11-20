"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, Gamepad2, Loader2, Pause, SearchX, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  EXTENSION_MINUTE_OPTIONS,
  deviceTypeLabel,
  formatLocalClock,
  formatMinutes,
  formatTimer,
  formatTry,
  isValidDeviceToken,
  livePlayedSeconds,
  liveRemainingSeconds,
  parsePublicDevice,
  type DeviceSession,
  type PublicDevice,
} from "@/lib/device-public";
import { cn } from "@/lib/utils";

const POLL_MS = 25_000;
const MIN_REFETCH_GAP_MS = 3_000;

type LoadState =
  | { kind: "loading" }
  | { kind: "notFound" }
  | { kind: "error" }
  | { kind: "ready"; device: PublicDevice; fetchedAt: number };

type Notice = { tone: "info" | "error"; text: string } | null;

function apiPath(token: string, suffix = "") {
  return `/api/menu/public/devices/${encodeURIComponent(token)}${suffix}`;
}

export function DeviceStatusView({ token }: { token: string }) {
  const validToken = isValidDeviceToken(token);
  const [state, setState] = useState<LoadState>(validToken ? { kind: "loading" } : { kind: "notFound" });
  const [now, setNow] = useState(() => Date.now());
  const [notice, setNotice] = useState<Notice>(null);
  const [submitting, setSubmitting] = useState<number | null>(null);
  const lastFetchRef = useRef(0);
  const inFlightRef = useRef(false);

  const applyDevice = useCallback((raw: unknown): PublicDevice | null => {
    const device = parsePublicDevice(raw);
    if (!device) {
      setState((prev) => (prev.kind === "ready" ? prev : { kind: "error" }));
      return null;
    }
    const fetchedAt = Date.now();
    setNow(fetchedAt);
    setState({ kind: "ready", device, fetchedAt });
    return device;
  }, []);

  const load = useCallback(
    async (force = false) => {
      if (!validToken || inFlightRef.current) return;
      if (!force && Date.now() - lastFetchRef.current < MIN_REFETCH_GAP_MS) return;
      inFlightRef.current = true;
      lastFetchRef.current = Date.now();
      try {
        const res = await fetch(apiPath(token), { cache: "no-store", headers: { Accept: "application/json" } });
        if (res.status === 404) {
          setState({ kind: "notFound" });
          return;
        }
        if (!res.ok) {
          // Keep showing the last good snapshot on a transient failure.
          setState((prev) => (prev.kind === "ready" ? prev : { kind: "error" }));
          return;
        }
        // A fresh snapshot supersedes any earlier request notice (staff may have handled it).
        if (applyDevice(await res.json().catch(() => null))) setNotice(null);
      } catch {
        setState((prev) => (prev.kind === "ready" ? prev : { kind: "error" }));
      } finally {
        inFlightRef.current = false;
      }
    },
    [applyDevice, token, validToken],
  );

  useEffect(() => {
    void load(true);
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") void load(true);
    }, POLL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    const onFocus = () => void load();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onFocus);
    };
  }, [load]);

  const session = state.kind === "ready" ? state.device.session : null;
  const ticking = session != null && !session.paused;

  useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(() => setNow(Date.now()), 1_000);
    return () => window.clearInterval(id);
  }, [ticking]);

  const requestExtension = useCallback(
    async (minutes: number) => {
      setSubmitting(minutes);
      setNotice(null);
      try {
        const res = await fetch(apiPath(token, "/extension-request"), {
          method: "POST",
          cache: "no-store",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ minutes }),
        });
        if (res.ok) {
          const device = applyDevice(await res.json().catch(() => null));
          // The pending-request card normally takes over; the notice covers a response without it.
          if (device?.session?.extensionRequestMinutes == null) {
            setNotice({ tone: "info", text: "İsteğiniz personele iletildi." });
          }
          return;
        }
        if (res.status === 409) {
          setNotice({ tone: "error", text: "Bu cihazda açık bir oturum yok. Sayfa güncelleniyor." });
          void load(true);
          return;
        }
        if (res.status === 404) {
          setState({ kind: "notFound" });
          return;
        }
        setNotice({ tone: "error", text: "İstek gönderilemedi. Lütfen tekrar deneyin." });
      } catch {
        setNotice({ tone: "error", text: "Bağlantı kurulamadı. Lütfen tekrar deneyin." });
      } finally {
        setSubmitting(null);
      }
    },
    [applyDevice, load, token],
  );

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] pt-6">
        {state.kind === "loading" && <LoadingCard />}
        {state.kind === "notFound" && <NotFoundCard />}
        {state.kind === "error" && <ErrorCard onRetry={() => void load(true)} />}
        {state.kind === "ready" && (
          <>
            <DeviceHeader device={state.device} />
            {state.device.status === "MAINTENANCE" ? (
              <MaintenanceCard />
            ) : state.device.session ? (
              <SessionCard
                session={state.device.session}
                fetchedAt={state.fetchedAt}
                now={now}
                submitting={submitting}
                notice={notice}
                onRequest={requestExtension}
              />
            ) : (
              <FreeCard device={state.device} />
            )}
          </>
        )}
        <p className="pt-2 text-center text-xs text-muted-foreground">AlgoryQR</p>
      </div>
    </main>
  );
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm", className)}>
      {children}
    </section>
  );
}

function StatusBadge({ device }: { device: PublicDevice }) {
  const paused = device.status === "PAUSED" || device.session?.paused === true;
  const [label, tone] =
    device.status === "MAINTENANCE"
      ? ["Bakımda", "bg-warning/15 text-warning"]
      : device.session
        ? paused
          ? ["Duraklatıldı", "bg-muted text-muted-foreground"]
          : ["Oturum açık", "bg-primary/10 text-primary"]
        : ["Boş", "bg-success/15 text-success"];
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-semibold", tone)}>
      {label}
    </span>
  );
}

function DeviceHeader({ device }: { device: PublicDevice }) {
  const typeLabel = deviceTypeLabel(device.deviceType);
  const subtitle = [typeLabel, device.branchName].filter(Boolean).join(" · ");
  return (
    <header className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Gamepad2 className="h-6 w-6" aria-hidden />
        </span>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold leading-tight">{device.deviceName}</h1>
          {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <StatusBadge device={device} />
    </header>
  );
}

function SessionCard({
  session,
  fetchedAt,
  now,
  submitting,
  notice,
  onRequest,
}: {
  session: DeviceSession;
  fetchedAt: number;
  now: number;
  submitting: number | null;
  notice: Notice;
  onRequest: (minutes: number) => void;
}) {
  const played = livePlayedSeconds(session.playedSeconds, session.paused, fetchedAt, now);
  const remaining = liveRemainingSeconds(session.remainingSeconds, session.paused, fetchedAt, now);
  const over = remaining != null && remaining < 0;
  const startedAt = formatLocalClock(session.startedAt);
  const details = [
    session.packageName && { label: "Paket", value: session.packageName },
    session.gameName && { label: "Oyun", value: session.gameName },
    session.plannedMinutes != null && { label: "Planlanan süre", value: formatMinutes(session.plannedMinutes) },
    startedAt && { label: "Başlangıç", value: startedAt },
    session.hourlyRate != null && { label: "Saatlik ücret", value: formatTry(session.hourlyRate) },
  ].filter((d): d is { label: string; value: string } => Boolean(d));

  return (
    <>
      <Card className="text-center">
        <p className="text-sm font-medium text-muted-foreground">Geçen süre</p>
        <p
          className="mt-1 font-mono text-6xl font-bold tabular-nums tracking-tight"
          aria-live="off"
          role="timer"
        >
          {formatTimer(played)}
        </p>
        {session.paused && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
            <Pause className="h-4 w-4" aria-hidden /> Oturum duraklatıldı
          </p>
        )}
        {remaining != null && (
          <div
            className={cn(
              "mt-4 rounded-xl px-4 py-3",
              over ? "bg-destructive/10 text-destructive" : "bg-muted text-foreground",
            )}
          >
            <p className="text-xs font-medium uppercase tracking-wide opacity-80">
              {over ? "Süre aşıldı" : "Kalan süre"}
            </p>
            <p className="font-mono text-3xl font-bold tabular-nums">
              {over ? `+${formatTimer(-remaining)}` : formatTimer(remaining)}
            </p>
          </div>
        )}
      </Card>

      {details.length > 0 && (
        <Card>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {details.map((d) => (
              <div key={d.label} className="min-w-0">
                <dt className="text-muted-foreground">{d.label}</dt>
                <dd className="truncate font-semibold">{d.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      <Card>
        <h2 className="text-base font-semibold">Güncel tutar</h2>
        <dl className="mt-3 space-y-2 text-sm">
          <Row label="Süre ücreti" value={formatTry(session.timeAmount)} />
          {session.items.length > 0 && (
            <ul className="space-y-1.5 border-y border-border py-2">
              {session.items.map((item, index) => (
                <li key={`${item.name}-${index}`} className="flex justify-between gap-3">
                  <span className="min-w-0 truncate">
                    <span className="text-muted-foreground">{item.quantity} ×</span> {item.name}
                  </span>
                  <span className="shrink-0 tabular-nums">{formatTry(item.lineTotal)}</span>
                </li>
              ))}
            </ul>
          )}
          {(session.items.length > 0 || (session.itemsAmount ?? 0) > 0) && (
            <Row label="Siparişler" value={formatTry(session.itemsAmount)} />
          )}
          <div className="flex items-baseline justify-between gap-3 pt-1">
            <dt className="font-semibold">Toplam</dt>
            <dd className="text-2xl font-bold tabular-nums">{formatTry(session.amount)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">
          Fiyat bilgi amaçlıdır; kesin tutar kasada hesaplanır.
        </p>
      </Card>

      <ExtensionCard session={session} submitting={submitting} notice={notice} onRequest={onRequest} />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

function ExtensionCard({
  session,
  submitting,
  notice,
  onRequest,
}: {
  session: DeviceSession;
  submitting: number | null;
  notice: Notice;
  onRequest: (minutes: number) => void;
}) {
  const pendingMinutes = session.extensionRequestMinutes;
  const requestedAt = formatLocalClock(session.extensionRequestedAt);

  if (pendingMinutes != null) {
    return (
      <Card className="border-success/40 bg-success/10">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
          <div>
            <p className="font-semibold">İsteğiniz personele iletildi</p>
            <p className="text-sm text-muted-foreground">
              +{formatMinutes(pendingMinutes)} ek süre
              {requestedAt ? ` · ${requestedAt}` : ""}. Personel onayladığında süreniz güncellenecek.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-primary" aria-hidden />
        <h2 className="text-base font-semibold">Süre iste</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Ek süre isteğiniz personele iletilir.</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {EXTENSION_MINUTE_OPTIONS.map((minutes) => (
          <Button
            key={minutes}
            type="button"
            variant="outline"
            className="h-12 rounded-xl text-base font-semibold"
            disabled={submitting != null}
            onClick={() => onRequest(minutes)}
          >
            {submitting === minutes ? <Loader2 className="animate-spin" aria-hidden /> : null}+{minutes} dk
          </Button>
        ))}
      </div>
      {notice && (
        <p
          role="status"
          className={cn("mt-3 text-sm", notice.tone === "error" ? "text-destructive" : "text-success")}
        >
          {notice.text}
        </p>
      )}
    </Card>
  );
}

function FreeCard({ device }: { device: PublicDevice }) {
  return (
    <>
      <Card className="text-center">
        <p className="text-2xl font-bold">Cihaz boş</p>
        <p className="mt-1 text-sm text-muted-foreground">Oynamak için personelden oturum açmasını isteyin.</p>
        {device.hourlyRate != null && (
          <p className="mt-4 text-sm">
            Saatlik ücret <span className="text-lg font-bold tabular-nums">{formatTry(device.hourlyRate)}</span>
          </p>
        )}
      </Card>
      {device.games.length > 0 && (
        <Card>
          <h2 className="text-base font-semibold">Yüklü oyunlar</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {device.games.map((game) => (
              <li key={game} className="rounded-full bg-muted px-3 py-1 text-sm">
                {game}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}

function MaintenanceCard() {
  return (
    <Card className="text-center">
      <Wrench className="mx-auto h-10 w-10 text-warning" aria-hidden />
      <p className="mt-3 text-2xl font-bold">Cihaz bakımda</p>
      <p className="mt-1 text-sm text-muted-foreground">Bu cihaz şu anda kullanılamıyor. Lütfen personele danışın.</p>
    </Card>
  );
}

function LoadingCard() {
  return (
    <Card className="flex flex-col items-center py-16 text-muted-foreground">
      <Loader2 className="h-8 w-8 animate-spin" aria-hidden />
      <p className="mt-3 text-sm">Cihaz bilgisi yükleniyor…</p>
    </Card>
  );
}

function NotFoundCard() {
  return (
    <Card className="mt-10 text-center">
      <SearchX className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden />
      <h1 className="mt-3 text-2xl font-bold">Cihaz bulunamadı</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Bu QR kod bir cihaza bağlı değil ya da artık kullanılmıyor. Lütfen personele danışın.
      </p>
    </Card>
  );
}

function ErrorCard({ onRetry }: { onRetry: () => void }) {
  return (
    <Card className="mt-10 text-center">
      <p className="text-xl font-bold">Bilgi alınamadı</p>
      <p className="mt-1 text-sm text-muted-foreground">Bağlantınızı kontrol edip tekrar deneyin.</p>
      <Button type="button" className="mt-4 rounded-full" onClick={onRetry}>
        Tekrar dene
      </Button>
    </Card>
  );
}
