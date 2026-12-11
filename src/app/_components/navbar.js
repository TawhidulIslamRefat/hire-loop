"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import logoImage from "../../images/logo.png";

const NAV_LINKS = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
];

const navLinkClass =
  "rounded-sm font-sans text-[16px] font-normal leading-[1.8] tracking-[-0.2px] text-white transition-colors hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

const getStartedClass =
  "inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-[12px] border border-[#090a15]/10 bg-primary px-[24px] font-ui text-[18px] font-medium leading-[1.45] text-white shadow-[inset_0px_3px_10px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function MenuIcon({ isOpen }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="h-6 w-6"
    >
      {isOpen ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-4 pt-4 text-white md:px-6 md:pt-5 lg:px-[60px] lg:pt-[24px]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[60px] w-full max-w-[1320px] items-center justify-between rounded-[16px] bg-nav pl-4 pr-2 md:h-[68px] md:pl-5 lg:h-[74px] lg:pl-[24px] lg:pr-[8px]"
      >
        <Link
          href="/"
          aria-label="HireLoop home"
          onClick={closeMenu}
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Image
            src={logoImage}
            alt="HireLoop"
            width={154}
            height={44}
            priority
            className="h-[36px] w-auto md:h-[40px] lg:h-[44px]"
          />
        </Link>

        <div className="hidden items-center pl-8 pr-2 py-2 lg:flex">
          <div className="flex items-center gap-[24px]">
            <div className="flex items-center gap-[40px]">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={navLinkClass}>
                  {link.label}
                </Link>
              ))}
            </div>

            <span aria-hidden="true" className="h-[24px] w-px bg-white/15" />

            <div className="flex items-center gap-[16px]">
              <Link
                href="/sign-in"
                className="inline-flex items-center justify-center rounded-[12px] px-[24px] py-[16px] font-heading text-[18px] font-semibold leading-[1.45] text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Sign In
              </Link>
              <Link href="/get-started" className={`${getStartedClass} w-[143px]`}>
                Get Started
              </Link>
            </div>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3 lg:hidden">
          <Link
            href="/get-started"
            className={`${getStartedClass} hidden h-[46px] px-5 text-[16px] md:inline-flex`}
          >
            Get Started
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="navbar-mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MenuIcon isOpen={isMenuOpen} />
          </button>
        </div>
      </nav>

      <div
        id="navbar-mobile-menu"
        hidden={!isMenuOpen}
        className="absolute inset-x-4 top-[calc(100%-4px)] rounded-[16px] border border-white/10 bg-nav px-4 pb-4 pt-2 shadow-2xl md:inset-x-6 lg:hidden"
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="block rounded-lg px-2 py-3 font-sans text-[16px] text-white transition-colors hover:bg-white/10"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-4">
          <Link
            href="/sign-in"
            onClick={closeMenu}
            className="rounded-lg px-2 py-3 font-heading text-[18px] font-semibold text-primary transition-colors hover:bg-white/10"
          >
            Sign In
          </Link>
          <Link
            href="/get-started"
            onClick={closeMenu}
            className={`${getStartedClass} w-full text-center`}
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
