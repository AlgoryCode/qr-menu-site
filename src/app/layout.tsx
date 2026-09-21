import type { Metadata } from "next";

import "./globals.css";
import Providers from "@/components/providers";

export const metadata: Metadata = {
  title: "AlgoryQR Menü",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
