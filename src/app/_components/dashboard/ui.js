import Link from "next/link";

import { Icon } from "./icons";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Panel({ className = "", children }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-hairline bg-elevated",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, titleClassName = "", children }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1
          className={cn(
            "text-[28px] font-semibold leading-[1.15] tracking-[-0.6px] text-soft",
            titleClassName,
          )}
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1.5 text-[13px] leading-5 text-muted">{subtitle}</p>
        ) : null}
      </div>
      {children ? (
        <div className="flex flex-wrap items-center gap-3">{children}</div>
      ) : null}
    </div>
  );
}

export function SectionTitle({ children, action }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-[18px] font-semibold leading-7 tracking-[-0.3px] text-soft">
        {children}
      </h2>
      {action}
    </div>
  );
}

const DELTA_TONES = {
  positive: "text-emerald-400",
  negative: "text-red-400",
  warning: "text-amber-400",
  neutral: "text-muted",
};

export function StatCard({
  icon,
  label,
  value,
  delta,
  deltaTone = "positive",
  layout = "label-top",
  className = "",
}) {
  if (layout === "icon-top") {
    return (
      <div
        className={cn(
          "flex flex-col justify-between gap-5 rounded-xl border border-hairline bg-elevated p-5",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg border border-hairline bg-white/[0.03] text-white/80">
            <Icon name={icon} className="size-[18px]" />
          </span>
          {delta ? (
            <span
              className={cn(
                "text-[11px] font-medium leading-5",
                DELTA_TONES[deltaTone] ?? DELTA_TONES.neutral,
              )}
            >
              {delta}
            </span>
          ) : null}
        </div>
        <div>
          <p className="text-[12px] leading-5 text-muted">{label}</p>
          <p className="mt-1 text-[24px] font-semibold leading-8 tracking-[-0.4px] text-soft">
            {value}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-elevated p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-[12px] leading-5 text-muted">{label}</span>
        <span className="text-white/80">
          <Icon name={icon} className="size-[18px]" />
        </span>
      </div>
      <p className="text-[28px] font-semibold leading-8 tracking-[-0.4px] text-soft">
        {value}
      </p>
    </div>
  );
}

const BADGE_TONES = {
  green: "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
  amber: "border-amber-400/25 bg-amber-400/10 text-amber-400",
  red: "border-red-400/25 bg-red-400/10 text-red-400",
  purple: "border-[#8b83ff]/30 bg-[#635bff]/15 text-[#b9b3ff]",
  blue: "border-sky-400/25 bg-sky-400/10 text-sky-400",
  neutral: "border-white/10 bg-white/5 text-muted",
  outline: "border-white/15 bg-transparent text-soft",
};

export function Badge({ tone = "neutral", dot = false, className = "", children }) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center gap-1.5 whitespace-nowrap rounded-md border px-2 text-[11px] font-medium leading-none",
        BADGE_TONES[tone] ?? BADGE_TONES.neutral,
        className,
      )}
    >
      {dot ? <span className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

const AVATAR_SIZES = {
  xs: "size-6 text-[9px]",
  sm: "size-8 text-[11px]",
  md: "size-9 text-[12px]",
  lg: "size-12 text-[14px]",
  xl: "size-16 text-[20px]",
};

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #6d65ff 0%, #2a2560 100%)",
  "linear-gradient(135deg, #0ea5e9 0%, #1e3a5f 100%)",
  "linear-gradient(135deg, #f59e0b 0%, #5f3a1e 100%)",
  "linear-gradient(135deg, #ec4899 0%, #5a1e3f 100%)",
  "linear-gradient(135deg, #10b981 0%, #1e4a3a 100%)",
  "linear-gradient(135deg, #dc2626 0%, #4a1e1e 100%)",
];

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function Avatar({ name = "", src, size = "md", className = "" }) {
  const hash = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);
  const gradient = AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-white ring-1 ring-white/10",
        AVATAR_SIZES[size] ?? AVATAR_SIZES.md,
        className,
      )}
      style={src ? undefined : { background: gradient }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  );
}

export function CompanyMark({ name = "", className = "" }) {
  const palette = [
    "bg-[#1f2937] text-white",
    "bg-[#312e81] text-[#c7d2fe]",
    "bg-[#3f1d38] text-[#fbcfe8]",
    "bg-[#0f3a34] text-[#a7f3d0]",
    "bg-[#3b230d] text-[#fde68a]",
    "bg-[#1e293b] text-[#bae6fd]",
  ];
  const hash = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);

  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-hairline text-[15px] font-semibold",
        palette[hash % palette.length],
        className,
      )}
    >
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg text-[13px] font-medium leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

export const buttonStyles = {
  primary: cn(BUTTON_BASE, "bg-white text-[#0b0b14] hover:bg-white/90"),
  brand: cn(
    BUTTON_BASE,
    "bg-brand text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] hover:bg-[#746cff]",
  ),
  outline: cn(
    BUTTON_BASE,
    "border border-white/15 bg-white/[0.03] text-soft hover:bg-white/[0.07]",
  ),
  ghost: cn(BUTTON_BASE, "text-muted hover:bg-white/5 hover:text-soft"),
  danger: cn(BUTTON_BASE, "text-red-400 hover:bg-red-400/10"),
};

export function Button({
  as = "button",
  variant = "outline",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const Tag = as;
  const sizes = {
    sm: "h-8 px-3",
    md: "h-10 px-4",
    lg: "h-11 px-5",
  };

  return (
    <Tag
      className={cn(buttonStyles[variant], sizes[size] ?? sizes.md, className)}
      {...(Tag === "button" ? { type: props.type ?? "button" } : {})}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function IconButton({ label, icon, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg border border-hairline bg-white/[0.02] text-muted transition-colors hover:bg-white/[0.06] hover:text-soft",
        className,
      )}
      {...props}
    >
      <Icon name={icon} className="size-4" />
    </button>
  );
}

export function SearchField({ placeholder, className = "", id, value, onChange, onSubmit }) {
  const content = (
    <>
      <Icon name="search" className="size-4 shrink-0 text-muted" />
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full min-w-0 bg-transparent text-[13px] leading-5 text-soft placeholder:text-muted focus:outline-none"
      />
    </>
  );

  if (onSubmit) {
    return (
      <form
        role="search"
        onSubmit={onSubmit}
        className={cn(
          "flex h-9 w-full items-center gap-2.5 rounded-lg border border-hairline bg-elevated px-3 focus-within:border-white/20",
          className,
        )}
      >
        {content}
      </form>
    );
  }

  return (
    <div
      className={cn(
        "flex h-9 w-full items-center gap-2.5 rounded-lg border border-hairline bg-elevated px-3 focus-within:border-white/20",
        className,
      )}
    >
      {content}
    </div>
  );
}

export function Pagination({ pages = 4, current = 1, className = "" }) {
  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center gap-1.5", className)}
    >
      <button
        type="button"
        aria-label="Previous page"
        className="inline-flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
      >
        <Icon name="chevron-left" className="size-4" />
      </button>
      {Array.from({ length: pages }, (_, index) => index + 1).map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === current ? "page" : undefined}
          className={cn(
            "inline-flex size-7 items-center justify-center rounded-md text-[12px] transition-colors",
            page === current
              ? "bg-white font-medium text-[#0b0b14]"
              : "text-muted hover:bg-white/5 hover:text-soft",
          )}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        aria-label="Next page"
        className="inline-flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
      >
        <Icon name="chevron-right" className="size-4" />
      </button>
    </nav>
  );
}

export const tableClasses = {
  wrap: "overflow-x-auto rounded-xl border border-hairline bg-elevated",
  table: "w-full min-w-[760px] border-collapse text-left",
  headRow: "border-b border-hairline bg-white/[0.015]",
  th: "px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.09em] text-muted",
  row: "border-b border-white/[0.05] transition-colors last:border-0 hover:bg-white/[0.02]",
  td: "px-5 py-4 align-middle text-[13px] leading-5 text-soft",
};

export function PlanBadge({ children }) {
  return (
    <span className="inline-flex h-6 items-center rounded-md border border-white/10 bg-white/[0.04] px-2.5 text-[11px] text-muted">
      {children}
    </span>
  );
}

export function EmptyState({ icon = "search", title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-white/10 px-6 py-14 text-center">
      <span className="flex size-11 items-center justify-center rounded-full bg-white/5 text-muted">
        <Icon name={icon} className="size-5" />
      </span>
      <p className="text-sm font-medium text-soft">{title}</p>
      {description ? <p className="max-w-sm text-xs leading-5 text-muted">{description}</p> : null}
      {action}
    </div>
  );
}

export function TextLink({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 text-[12px] text-muted transition-colors hover:text-soft",
        className,
      )}
    >
      {children}
    </Link>
  );
}
