import { ReactNode, HTMLAttributes } from "react";

/**
 * Base surface container — 1px subtle border, soft shadow, 14px radius.
 * Set `interactive` for tappable cards (document tiles) to get the hover lift.
 */
export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Adds hover lift + pointer cursor. */
  interactive?: boolean;
  /** CSS padding value. @default var(--space-4) */
  padding?: string;
  /** Element/tag to render. @default "div" */
  as?: keyof JSX.IntrinsicElements;
  children?: ReactNode;
}

export function Card(props: CardProps): JSX.Element;
