import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  external?: boolean;
  className?: string;
  children: ReactNode;
};

// Looks like a button, but it is a link: it goes somewhere
// (phone app, Google Maps, another page). Real <button> is for actions on the page.
const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600";

// sm (40px) is only for the laptop header, where the mouse is precise.
// Touch screens keep md (48px): bigger than the 44px minimum touch target.
const sizes = {
  md: "h-12 px-6 text-body",
  sm: "h-10 px-4 text-sm",
};

// Brief rule: solid blue ONLY for conversion actions (Call, Directions).
// Everything else is secondary: white with a border.
const variants = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-700 active:bg-primary-700",
  secondary:
    "border border-neutral-300 bg-white text-neutral-900 hover:border-neutral-500 active:bg-primary-50",
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  children,
}: ButtonLinkProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  // Pages of our own site ("/contacts"): the i18n Link adds the language
  // (/ru/contacts) and changes the page without a full reload. tel: and https: links stay a plain <a>.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      // New tab + noopener: the opened site can't control our page.
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
