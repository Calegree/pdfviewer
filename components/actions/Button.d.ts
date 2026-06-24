import { ReactNode, ButtonHTMLAttributes } from "react";

/**
 * The primary action control. Emerald fill for the main action on a screen,
 * secondary (bordered) for the rest, ghost for low-emphasis inline actions,
 * danger for destructive confirmations.
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. @default "primary" */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /** Icon node rendered before the label. */
  leadingIcon?: ReactNode;
  /** Icon node rendered after the label. */
  trailingIcon?: ReactNode;
  disabled?: boolean;
  children?: ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
