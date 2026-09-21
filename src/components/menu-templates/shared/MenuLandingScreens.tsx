"use client";

import type { ReactNode } from "react";

import type { MenuProfileApiItem } from "@/lib/api";

import type { PublicMenuLandingPanel } from "@/lib/public-menu-paths";

import { ContactPanel } from "./ContactPanel";
import { FeedbackForm } from "./FeedbackForm";
import { GoogleReviewsPanel } from "./GoogleReviewsPanel";
import { MenuLandingHub } from "./MenuLandingHub";
import { MenuLandingPanelShell } from "./MenuLandingPanelShell";
import { ReservationForm } from "./ReservationForm";

type FeedbackControl = {
  ratingAvg: number | null;
  ratingCount: number;
  userRating?: number | null;
  submitting?: boolean;
  onSubmit: (score: number, comment?: string) => void | Promise<void>;
};

type MenuLandingScreensProps = {
  menu: MenuProfileApiItem;
  panel: PublicMenuLandingPanel;
  identifier: string;
  onBackToLanding: () => void;
  feedback: FeedbackControl;
  tableToken?: string;
  hubClassName?: string;
  hubCardClassName?: string;
  hubTitleClassName?: string;
  hubSubtitleClassName?: string;
  panelClassName?: string;
  backClassName?: string;
  formClassName?: string;
  inputClassName?: string;
  buttonClassName?: string;
  contactItemClassName?: string;
  feedbackWrapClassName?: string;
  reservationBackgroundUrl?: string;
  contactBackgroundUrl?: string;
  feedbackBackgroundUrl?: string;
};

function PanelBackdrop({
  src,
  children,
}: {
  src: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-[calc(100dvh-8rem)] overflow-hidden">
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[color-mix(in_oklch,var(--lx-bg,oklch(0.16_0.012_60))_58%,transparent)]" />
      <div className="relative mx-auto flex min-h-[calc(100dvh-8rem)] max-w-xl items-center px-4 py-8 sm:px-6">
        <div className="w-full rounded-2xl border border-[var(--lx-border,rgba(255,255,255,0.12))] bg-[color-mix(in_oklch,var(--lx-bg,oklch(0.16_0.012_60))_82%,transparent)] p-1 shadow-2xl backdrop-blur-md">
          {children}
        </div>
      </div>
    </div>
  );
}

export function MenuLandingScreens({
  menu,
  panel,
  identifier,
  onBackToLanding,
  feedback,
  tableToken,
  hubClassName,
  hubCardClassName,
  hubTitleClassName,
  hubSubtitleClassName,
  panelClassName,
  backClassName,
  formClassName,
  inputClassName,
  buttonClassName,
  contactItemClassName,
  feedbackWrapClassName,
  reservationBackgroundUrl,
  contactBackgroundUrl,
  feedbackBackgroundUrl,
}: MenuLandingScreensProps) {
  if (panel === "landing") {
    return (
      <MenuLandingHub
        businessName={menu.businessName}
        slogan={menu.slogan}
        logoUrl={menu.logoUrl}
        identifier={identifier}
        tableToken={tableToken}
        className={hubClassName}
        cardClassName={hubCardClassName}
        titleClassName={hubTitleClassName}
        subtitleClassName={hubSubtitleClassName}
      />
    );
  }

  const shell = (
    <MenuLandingPanelShell onBack={onBackToLanding} className={panelClassName} backClassName={backClassName}>
      {panel === "reservation" ? (
        <ReservationForm
          publicId={menu.publicId ?? identifier}
          className={formClassName}
          inputClassName={inputClassName}
          buttonClassName={buttonClassName}
        />
      ) : null}
      {panel === "feedback" ? (
        <div className={feedbackWrapClassName ?? "space-y-3 px-4 py-4"}>
          <h2 className="font-display text-2xl font-semibold text-gradient-gold">Geri Bildirim</h2>
          <FeedbackForm
            title="Menüyü puanla"
            ratingAvg={feedback.ratingAvg}
            ratingCount={feedback.ratingCount}
            userRating={feedback.userRating}
            submitting={feedback.submitting}
            onSubmit={feedback.onSubmit}
            buttonClassName={buttonClassName}
          />
        </div>
      ) : null}
      {panel === "contact" ? (
        <ContactPanel menu={menu} className={formClassName} itemClassName={contactItemClassName} />
      ) : null}
      {panel === "reviews" ? (
        <GoogleReviewsPanel businessName={menu.businessName} address={menu.address} />
      ) : null}
    </MenuLandingPanelShell>
  );

  if (panel === "reservation" && reservationBackgroundUrl) {
    return <PanelBackdrop src={reservationBackgroundUrl}>{shell}</PanelBackdrop>;
  }
  if (panel === "feedback" && feedbackBackgroundUrl) {
    return <PanelBackdrop src={feedbackBackgroundUrl}>{shell}</PanelBackdrop>;
  }
  if (panel === "contact" && contactBackgroundUrl) {
    return <PanelBackdrop src={contactBackgroundUrl}>{shell}</PanelBackdrop>;
  }
  if (panel === "contact") {
    return <div className="mx-auto max-w-xl">{shell}</div>;
  }
  return shell;
}
