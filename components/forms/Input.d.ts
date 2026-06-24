import { ReactNode, InputHTMLAttributes } from "react";

/**
 * Single-line text field. Supports a label, leading/trailing icons, helper
 * text and an error state. Used for search, rename, account fields.
 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  /** Show error styling (red border + red helper text). */
  error?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

export function Input(props: InputProps): JSX.Element;
