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

const linkClassName =
  "rounded-sm font-heading text-[18px] font-semibold leading-none text-white transition-colors hover:text-[#c8c2ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5c53fe]";

const ctaClassName =
  "inline-flex h-[46px] w-[132px] items-center justify-center rounded-[10px] bg-[#5c53fe] font-heading text-[16px] font-semibold text-white transition-colors hover:bg-[#6d65ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5c53fe] md:h-[52px] md:w-[144px] lg:h-[58px] lg:w-[153px] lg:text-[18px]";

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
    <header data-node-id="12022:10936" className="relative z-50 text-white">
      <nav
        aria-label="Primary navigation"
        className="flex h-[72px]  items-center rounded-[6px] bg-[#222222] pl-4 pr-4 md:h-[81px] md:pl-[25px] md:pr-[12px]"
      >
        <Link
          href="/"
          aria-label="HireLoop home"
          onClick={closeMenu}
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5c53fe]"
        >
          <Image
            src={logoImage}
            alt="HireLoop"
            width={154}
            height={44}
            priority
            className="h-9 w-auto md:h-[48px] md:w-[169px]"
          />
        </Link>

        <div className="ml-auto hidden items-center lg:flex">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${linkClassName} ${
                index === 1 ? "lg:ml-[36px]" : index === 2 ? "lg:ml-[34px]" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/sign-in"
            className={`${linkClassName} lg:ml-[74px] lg:text-[#756efa]`}
          >
            Sign In
          </Link>
          <Link href="/get-started" className={`${ctaClassName} lg:ml-[45px]`}>
            Get Started
          </Link>
        </div>

        <div className="ml-auto flex items-center gap-3 lg:hidden">
          <Link href="/get-started" className={`${ctaClassName} hidden md:inline-flex`}>
            Get Started
          </Link>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="navbar-mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5c53fe]"
          >
            <MenuIcon isOpen={isMenuOpen} />
          </button>
        </div>
      </nav>

      <div
        id="navbar-mobile-menu"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full rounded-b-[6px] border-t border-white/10 bg-[#222222] px-4 pb-6 pt-3 shadow-2xl md:px-[29px]"
      >
        <ul className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="block rounded-md px-2 py-3 font-heading text-[18px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/sign-in"
            onClick={closeMenu}
            className="rounded-md px-2 py-3 font-heading text-[18px] font-semibold text-[#756efa] transition-colors hover:bg-white/10"
          >
            Sign In
          </Link>
          <Link
            href="/get-started"
            onClick={closeMenu}
            className={`${ctaClassName} w-full text-center md:hidden`}
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
