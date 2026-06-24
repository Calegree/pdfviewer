import { InputHTMLAttributes } from "react";

/**
 * Instant-apply on/off toggle (settings that take effect immediately —
 * dark mode, continuous scroll, auto-save). Emerald track when on.
 */
export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "checked"> {
  checked?: boolean;
  /** (checked, event) => void */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  disabled?: boolean;
}

export function Switch(props: SwitchProps): JSX.Element;
