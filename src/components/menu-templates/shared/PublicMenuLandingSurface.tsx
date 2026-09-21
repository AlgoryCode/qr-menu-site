"use client";

import type { MenuProfileApiItem } from "@/lib/api";

import { LuxurySiteLayout } from "../luxury/LuxurySiteLayout";
import { MenuLandingHub } from "./MenuLandingHub";

type PublicMenuLandingSurfaceProps = {
  menu: MenuProfileApiItem;
  identifier: string;
};

export function PublicMenuLandingSurface({
  menu,
  identifier,
}: PublicMenuLandingSurfaceProps) {
  return (
    <LuxurySiteLayout menu={menu}>
      <MenuLandingHub
        businessName={menu.businessName}
        slogan={menu.slogan}
        logoUrl={menu.logoUrl}
        identifier={identifier}
      />
    </LuxurySiteLayout>
  );
}
