import type { ButtonHTMLAttributes } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary"; preview?: "hover" | "focus" | "active" };
export function Button({ variant = "primary", preview, className = "", ...props }: Props) {
  return <button className={`ui-button ui-button--${variant} ${className}`} data-preview={preview} {...props} />;
}
