import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

export interface AppLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
}

/**
 * Renders a native anchor for in-page hash links so repeat clicks always
 * scroll back to the target, and Next.js Link for route navigation.
 */
export function AppLink({ href, children, ...props }: AppLinkProps) {
  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}
