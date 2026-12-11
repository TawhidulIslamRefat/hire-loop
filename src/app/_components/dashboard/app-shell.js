"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import logoImage from "../../../images/logo.png";
import { Icon } from "./icons";
import { Avatar, SearchField, cn } from "./ui";

const ROLE_LABELS = {
  seeker: "Seeker Portal",
  recruiter: "Recruiter",
  admin: "Admin Console",
};

function NavItems({ nav, pathname, onNavigate }) {
  return (
    <nav aria-label="Dashboard navigation" className="flex w-full flex-col gap-0.5">
      {nav.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/dashboard" &&
            item.href !== "/recruiter" &&
            item.href !== "/admin" &&
            pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-[34px] items-center gap-2.5 rounded-md px-2.5 text-[13px] font-medium leading-5 tracking-[-0.065px] transition-colors",
              active
                ? "bg-white/[0.07] text-soft shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]"
                : "text-muted hover:bg-white/[0.04] hover:text-soft",
            )}
          >
            {active ? (
              <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-brand" />
            ) : null}
            <Icon name={item.icon} className="size-[18px] shrink-0" />
            <span className="truncate">{item.label}</span>
            {item.badge ? (
              <span className="ml-auto rounded-full bg-brand/20 px-1.5 text-[10px] leading-4 text-[#b9b3ff]">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

function Identity({ identity, role }) {
  return (
    <div className="relative flex w-full items-center gap-3 overflow-hidden rounded-lg border border-hairline bg-elevated p-2.5">
      <Avatar name={identity.name} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold leading-5 text-soft">
          {identity.name}
        </p>
        <p className="truncate text-[12px] leading-4 text-muted">{identity.subtitle}</p>
      </div>
      {identity.badge ? (
        <span className="self-start rounded-md border border-brand/25 bg-brand/10 px-1.5 py-0.5 text-[9px] font-medium leading-[14px] text-[#b9b3ff]">
          {identity.badge}
        </span>
      ) : null}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_0px_0px_#ffffff0a]" />
    </div>
  );
}

function SidebarContent({ nav, pathname, identity, role, identityPosition = "top", footer, onNavigate }) {
  return (
    <>
      <div className="flex w-full flex-col gap-5">
        <Link
          href="/"
          aria-label="HireLoop home"
          className="ml-2.5 w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Image
            src={logoImage}
            alt="HireLoop"
            width={112}
            height={32}
            className="h-8 w-[112px] object-contain object-left"
          />
        </Link>
        {identityPosition === "top" ? (
          <div className="flex flex-col gap-4">
            <Identity identity={identity} role={role} />
            <NavItems nav={nav} pathname={pathname} onNavigate={onNavigate} />
          </div>
        ) : (
          <NavItems nav={nav} pathname={pathname} onNavigate={onNavigate} />
        )}
      </div>

      <div className="mt-auto flex w-full flex-col gap-3">
        {footer}
        {identityPosition === "bottom" ? <Identity identity={identity} role={role} /> : null}
        {identityPosition === "top" ? (
          <button
            type="button"
            className="flex h-[34px] items-center gap-2.5 rounded-md px-2.5 text-[13px] font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-soft"
          >
            <Icon name="logout" className="size-[18px]" />
            Logout
          </button>
        ) : null}
      </div>
    </>
  );
}

export default function AppShell({
  nav,
  identity,
  role = "seeker",
  identityPosition = "top",
  searchPlaceholder = "Search for opportunities...",
  showHeader = true,
  headerVariant = "seeker",
  footer = null,
  fab = null,
  children,
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const shellFooter =
    footer ??
    (role === "seeker" ? (
      <button
        type="button"
        className="flex h-9 w-full items-center justify-center rounded-lg bg-white text-[12px] font-semibold text-[#0b0b14] transition-colors hover:bg-white/90"
      >
        Post Resume
      </button>
    ) : null);

  return (
    <div className="min-h-screen bg-app text-soft lg:flex lg:h-screen lg:overflow-hidden lg:p-2">
      <aside className="hidden w-[248px] shrink-0 flex-col gap-5 px-3 pb-4 pt-5 lg:flex">
        <SidebarContent
          nav={nav}
          pathname={pathname}
          identity={identity}
          role={role}
          identityPosition={identityPosition}
          footer={shellFooter}
        />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:ml-2 lg:overflow-hidden lg:rounded-xl lg:border lg:border-white/[0.06] lg:bg-panel">
        <div className="flex h-14 shrink-0 items-center justify-between gap-4 px-4 lg:hidden">
          <Link href="/" aria-label="HireLoop home">
            <Image src={logoImage} alt="HireLoop" width={112} height={32} className="h-8 w-auto" />
          </Link>
          <button
            type="button"
            aria-label="Open dashboard menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-hairline text-soft"
          >
            <Icon name="menu" className="size-5" />
          </button>
        </div>

        {showHeader ? (
          <header
            className={cn(
              "hidden h-14 shrink-0 items-center justify-between gap-4 border-b border-white/[0.04] px-6 lg:flex",
              !showHeader && "lg:hidden",
            )}
          >
            <SearchField
              id="dashboard-search"
              placeholder={searchPlaceholder}
              className="h-9 w-[380px] max-w-full"
            />

            {headerVariant === "admin" ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
                >
                  <Icon name="bell" className="size-[18px]" />
                </button>
                <button
                  type="button"
                  aria-label="Help"
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
                >
                  <Icon name="help-circle" className="size-[18px]" />
                </button>
                <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/10" />
                <button
                  type="button"
                  className="inline-flex h-8 items-center gap-2 rounded-md px-2 text-[12px] text-soft transition-colors hover:bg-white/5"
                >
                  Admin View
                  <Icon name="chevron-down" className="size-3.5 text-muted" />
                </button>
                <Avatar name={identity.name} size="xs" />
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/dashboard/applications"
                  aria-label="Messages"
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
                >
                  <Icon name="mail" className="size-[18px]" />
                </Link>
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
                >
                  <Icon name="bell" className="size-[18px]" />
                  <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-brand" />
                </button>
                <span aria-hidden="true" className="mx-1.5 h-5 w-px bg-white/10" />
                <Avatar name={identity.name} size="sm" />
              </div>
            )}
          </header>
        ) : null}

        <main className="flex-1 px-4 py-5 sm:px-6 lg:overflow-y-auto lg:px-6 lg:py-6">
          {children}
        </main>
      </div>

      {fab}

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div className="relative flex h-full w-[280px] flex-col gap-5 overflow-y-auto border-r border-hairline bg-app px-3 pb-4 pt-5">
            <div className="flex items-center justify-between pl-1">
              <Link href="/" aria-label="HireLoop home">
                <Image src={logoImage} alt="HireLoop" width={112} height={32} className="h-8 w-auto" />
              </Link>
              <button
                type="button"
                aria-label="Close dashboard menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex size-8 items-center justify-center rounded-md text-muted hover:bg-white/5 hover:text-soft"
              >
                <Icon name="x" className="size-5" />
              </button>
            </div>
            <SidebarContent
              nav={nav}
              pathname={pathname}
              identity={identity}
              role={role}
              identityPosition="top"
              footer={shellFooter}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function FloatingAction({ href, label = "Create new" }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="fixed bottom-6 right-6 z-20 inline-flex size-12 items-center justify-center rounded-full bg-white text-[#0b0b14] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 lg:bottom-8 lg:right-8"
    >
      <Icon name="plus" className="size-5" strokeWidth={1.8} />
    </Link>
  );
}
