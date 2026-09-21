export type MenuLandingAction =
  | "reservation"
  | "menu"
  | "feedback"
  | "contact"
  | "reviews";

export type MenuLandingPanel = "landing" | MenuLandingAction;
