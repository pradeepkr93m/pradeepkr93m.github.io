import type { ComponentProps } from "react";
import { Icon, type IconName } from "./Icon";

const LOOK = {
  primary: "bg-ink text-[var(--base)] hover:bg-mint",
  secondary: "border border-line bg-raised/60 hover:border-mint",
};
type Look = keyof typeof LOOK;

export const buttonClass = (look: Look = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 font-semibold transition duration-200 active:scale-[0.97] ${LOOK[look]}`;

/** A link that looks like a button. */
export function ButtonLink({ look, icon, className = "", children, ...rest }: ComponentProps<"a"> & { look?: Look; icon?: IconName }) {
  return (
    <a className={`${buttonClass(look)} ${className}`} {...rest}>
      {icon && <Icon name={icon} className="size-[1.15rem]" />}
      {children}
    </a>
  );
}
