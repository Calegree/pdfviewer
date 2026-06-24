import { HTMLAttributes } from "react";

/**
 * Horizontal progress bar — determinate when `value` is set (0–100),
 * indeterminate (animated) when omitted. Used for document render and uploads.
 */
export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100. Omit/null for indeterminate. */
  value?: number | null;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** @default "brand" */
  tone?: "brand" | "success" | "warning";
}

export function ProgressBar(props: ProgressBarProps): JSX.Element;
