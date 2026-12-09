"use client";
import type { ReactNode } from "react";
import { scrollToId } from "./Header";

type Props = { to: string; className?: string; children: ReactNode; translate?: "yes" | "no"; "data-reveal"?: boolean };

export default function Jump({ to, className, children, ...rest }: Props) {
  return (
    <a
      href={`#${to}`}
      className={className}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        scrollToId(to);
      }}
    >
      {children}
    </a>
  );
}
