import { InputHTMLAttributes } from "react";

/**
 * Square selection control with an emerald checked state and an optional
 * inline label. Use for multi-select lists and settings toggles that aren't
 * instant-apply (those use Switch).
 */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "checked"> {
  checked?: boolean;
  /** (checked, event) => void */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  disabled?: boolean;
}

export function Checkbox(props: CheckboxProps): JSX.Element;
