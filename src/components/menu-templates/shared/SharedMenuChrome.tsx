"use client";

import { CartSheet } from "./CartSheet";
import { TableBadge } from "./TableBadge";
import { TableUnavailableOverlay } from "./TableUnavailableOverlay";

export function SharedMenuChrome() {
  return (
    <>
      <TableBadge />
      <CartSheet />
      <TableUnavailableOverlay />
    </>
  );
}
