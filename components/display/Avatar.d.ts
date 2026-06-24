import { HTMLAttributes } from "react";

/**
 * Circular user avatar. Renders `src` image, or deterministic colored
 * initials when no image is available.
 */
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Full name — used for initials + alt text. */
  name?: string;
  /** Image URL; falls back to initials when absent. */
  src?: string | null;
  /** @default "md" */
  size?: "xs" | "sm" | "md" | "lg";
}

export function Avatar(props: AvatarProps): JSX.Element;
