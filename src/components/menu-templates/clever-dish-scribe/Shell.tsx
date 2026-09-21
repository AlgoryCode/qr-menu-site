"use client";

import type { ReactNode } from "react";

import type { MenuProfileApiItem } from "@/lib/api";
import { CleverDishScribeCartBar } from "./CartBar";
import { CleverDishScribeFooter } from "./Footer";
import { CleverDishScribeNavbar } from "./Navbar";

type CleverDishScribeShellProps = {
  menu: Pick<MenuProfileApiItem, "businessName" | "logoUrl" | "phone" | "email" | "address" | "qrId">;
  children: ReactNode;
};

export function CleverDishScribeShell({ menu, children }: CleverDishScribeShellProps) {
  return (
    <div className="clever-dish-scribe-menu flex min-h-[100dvh] flex-col">
      <CleverDishScribeNavbar menu={menu} />
      <div className="flex-1 pb-24">{children}</div>
      <CleverDishScribeFooter menu={menu} />
      <CleverDishScribeCartBar />
    </div>
  );
}
