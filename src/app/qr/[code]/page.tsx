import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { fetchPublicQr, type PublicQr } from "@/lib/server/public-qr";

import { CopyButton } from "./CopyButton";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "AlgoryQR", robots: { index: false, follow: false } };

function Shell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-4">
      <section className="w-full max-w-sm space-y-4 rounded-xl border border-border bg-card p-6">
        <h1 className="break-words text-lg font-semibold text-foreground">{title}</h1>
        {children}
      </section>
    </main>
  );
}

function Rows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="space-y-2 text-sm">
      {rows
        .filter((row) => row.value)
        .map((row) => (
          <div key={row.label}>
            <dt className="text-xs text-muted-foreground">{row.label}</dt>
            <dd className="break-words text-foreground">{row.value}</dd>
          </div>
        ))}
    </dl>
  );
}

function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button asChild className="w-full">
      <a href={href}>{children}</a>
    </Button>
  );
}

function isWebUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

function QrContent({ qr, code }: { qr: PublicQr; code: string }) {
  const field = (key: string) => String(qr.details[key] ?? "");

  if (qr.type === "mail") {
    return (
      <Shell title={qr.name}>
        <Rows
          rows={[
            { label: "E-posta", value: field("mail") },
            { label: "Konu", value: field("subject") },
            { label: "Mesaj", value: field("body") },
          ]}
        />
        <ActionLink href={qr.content}>E-posta yaz</ActionLink>
      </Shell>
    );
  }

  if (qr.type === "contact") {
    return (
      <Shell title={field("fullName")}>
        <Rows
          rows={[
            { label: "Ünvan", value: field("title") },
            { label: "Şirket", value: field("company") },
            { label: "Telefon", value: field("phone") },
            { label: "E-posta", value: field("mail") },
          ]}
        />
        <ActionLink href={`/qr/${code}/contact.vcf`}>Rehbere ekle</ActionLink>
      </Shell>
    );
  }

  if (qr.type === "wifi") {
    const password = String(qr.details.password ?? "");
    return (
      <Shell title={qr.name}>
        <Rows
          rows={[
            { label: "Ağ adı", value: field("ssid") },
            { label: "Şifre", value: password || "Şifresiz ağ" },
          ]}
        />
        {password ? <CopyButton value={password} label="Şifreyi kopyala" /> : null}
        <p className="text-xs text-muted-foreground">Telefonunuzun WiFi ayarlarından bu ağı seçip bağlanın.</p>
      </Shell>
    );
  }

  if (qr.type === "location") {
    const query = encodeURIComponent(`${field("latitude")},${field("longitude")}`);
    return (
      <Shell title={field("label") || qr.name}>
        <Rows rows={[{ label: "Koordinat", value: `${field("latitude")}, ${field("longitude")}` }]} />
        <ActionLink href={`https://www.google.com/maps/search/?api=1&query=${query}`}>Haritada aç</ActionLink>
      </Shell>
    );
  }

  return (
    <Shell title={qr.name}>
      <p className="whitespace-pre-wrap break-words text-sm text-foreground">{qr.content}</p>
      <CopyButton value={qr.content} />
    </Shell>
  );
}

export default async function PublicQrPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const result = await fetchPublicQr(code, true);

  if (result.status === "missing") {
    return (
      <Shell title="Bu QR kod artık kullanılmıyor">
        <p className="text-sm text-muted-foreground">Kod silinmiş veya devre dışı bırakılmış olabilir.</p>
      </Shell>
    );
  }
  if (result.status === "error") {
    return (
      <Shell title="Şu anda açılamadı">
        <p className="text-sm text-muted-foreground">Lütfen birazdan yeniden deneyin.</p>
      </Shell>
    );
  }
  // A link, or a location given as a map link (e.g. a Google Maps business profile), opens straight away.
  const opensDirectly = result.qr.type === "link" || (result.qr.type === "location" && "mapsUrl" in result.qr.details);
  if (opensDirectly && isWebUrl(result.qr.content)) {
    redirect(result.qr.content);
  }
  return <QrContent qr={result.qr} code={code} />;
}
