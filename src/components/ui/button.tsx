import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

/**
 * Button — the single source of truth for interactive actions.
 *
 * Variants:
 *   primary   — navy-700 fill, white text. ~4.9:1 contrast on white.
 *   secondary — white fill, navy-700 text + border. For secondary actions
 *               on light surfaces.
 *   ghost     — transparent, navy-700 text + navy-600 border. For the
 *               lightest emphasis.
 *   inverse   — white fill, navy-800 text. Use ONLY on dark (navy/ink)
 *               surfaces; pairs with the .on-surface-dark focus ring.
 *
 * Renders as <button> by default, or as <a> when `href` is supplied.
 * Size defaults to `md`. Motion is limited to a 150ms background
 * colour transition — no scale, shadow, or spring effects.
 */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-brand font-sans " +
  "font-semibold select-none transition-colors duration-150 " +
  "disabled:opacity-50 disabled:cursor-not-allowed " +
  "focus-visible:outline-3 focus-visible:outline-navy-600 " +
  "focus-visible:outline-offset-2";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-700 text-white hover:bg-navy-800 active:bg-navy-900 " +
    "focus-visible:outline-navy-400",
  secondary:
    "bg-white text-navy-700 ring-1 ring-inset ring-navy-300 " +
    "hover:bg-navy-50 active:bg-navy-100",
  ghost:
    "bg-transparent text-navy-700 ring-1 ring-inset ring-navy-600 " +
    "hover:bg-navy-50 active:bg-navy-100",
  inverse:
    "bg-white text-navy-800 hover:bg-navy-50 active:bg-navy-100 " +
    "focus-visible:outline-sky-400",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-13 px-6 text-lg",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Wrap in the dark-surface focus-ring context (.on-surface-dark). */
  onDark?: boolean;
  children: ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
    href: string;
};

export function Button(props: ButtonAsButton | ButtonAsAnchor) {
  const {
    variant = "primary",
    size = "md",
    onDark = false,
    children,
    ...rest
  } = props;

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    onDark ? "on-surface-dark" : "",
  ].join(" ");

  if (typeof rest.href === "string") {
    const { href, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
}
