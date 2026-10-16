import { API_BASE_URL } from "@/lib/config";

export type HealthStatus = "ok" | "degraded";

export type HealthCheckResult = {
  ok: boolean;
  status?: number;
  latencyMs: number;
  error?: string;
};

export type HealthReport = {
  status: HealthStatus;
  service: "qr-menu-site";
  timestamp: string;
  deployEnv?: string;
  version?: string;
  checks?: {
    api?: HealthCheckResult;
  };
};

const SERVICE_NAME = "qr-menu-site" as const;

function readDeployEnv(): string | undefined {
  const raw =
    process.env.APP_ENV?.trim() ||
    process.env.DEPLOY_ENV?.trim() ||
    (process.env.NODE_ENV === "production" ? "production" : undefined);
  return raw || undefined;
}

function readVersion(): string | undefined {
  return (
    process.env.GIT_COMMIT?.trim() ||
    process.env.IMAGE_TAG?.trim() ||
    process.env.VERCEL_GIT_COMMIT_SHA?.trim()?.slice(0, 7) ||
    undefined
  );
}

async function probeUrl(url: string, timeoutMs: number): Promise<HealthCheckResult> {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      cache: "no-store",
    });
    const latencyMs = Date.now() - started;
    const ok = response.status < 500;
    return { ok, status: response.status, latencyMs };
  } catch (error) {
    const latencyMs = Date.now() - started;
    const message = error instanceof Error ? error.message : "request failed";
    return { ok: false, latencyMs, error: message };
  } finally {
    clearTimeout(timer);
  }
}

export async function buildHealthReport(options?: { deep?: boolean }): Promise<HealthReport> {
  const report: HealthReport = {
    status: "ok",
    service: SERVICE_NAME,
    timestamp: new Date().toISOString(),
    deployEnv: readDeployEnv(),
    version: readVersion(),
  };

  if (!options?.deep) {
    return report;
  }

  const api = await probeUrl(`${API_BASE_URL}/health`, 4_000);
  report.checks = { api };
  if (!api.ok) {
    report.status = "degraded";
  }

  return report;
}

export function healthHttpStatus(report: HealthReport, deep: boolean): number {
  if (!deep || report.status === "ok") return 200;
  return 503;
}
