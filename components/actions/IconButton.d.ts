import { ReactNode, ButtonHTMLAttributes } from "react";

/**
 * Square, icon-only control — toolbar buttons, page controls, overflow menus.
 * Always pass `label` for accessibility. `active` gives it the emerald
 * selected state used for toggled tools (highlight, search, bookmark).
 */
export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** @default "ghost" */
  variant?: "ghost" | "outline" | "solid";
  /** Toggled/selected state (emerald tint). */
  active?: boolean;
  disabled?: boolean;
  /** Accessible name — required. */
  label: string;
  /** The icon node (e.g. <i data-lucide="search" />). */
  children: ReactNode;
}

export function IconButton(props: IconButtonProps): JSX.Element;
