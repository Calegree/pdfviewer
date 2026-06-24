import { ReactNode, HTMLAttributes } from "react";

/**
 * Small status / count pill — file types (PDF), sync status, annotation
 * counts, "New" markers. Soft (tinted fill) by default, outline available.
 */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default "neutral" */
  tone?: "neutral" | "brand" | "success" | "warning" | "danger" | "info";
  /** @default "soft" */
  variant?: "soft" | "outline";
  /** @default "md" */
  size?: "sm" | "md";
  /** Render a leading status dot. */
  dot?: boolean;
  children?: ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
