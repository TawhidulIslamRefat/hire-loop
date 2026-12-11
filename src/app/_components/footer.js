import Image from "next/image";
import Link from "next/link";

import logoImage from "../../images/logo.png";

const ASSET_BASE = "/figma/landing";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Job discovery", href: "/jobs" },
      { label: "Worker AI", href: "/worker-ai" },
      { label: "Companies", href: "/companies" },
      { label: "Salary data", href: "/salary-data" },
    ],
  },
  {
    title: "Navigations",
    links: [
      { label: "Help center", href: "/help" },
      { label: "Career library", href: "/career-library" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Brand Guideline", href: "/brand-guideline" },
      { label: "Newsroom", href: "/newsroom" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: `${ASSET_BASE}/icon-facebook.png`,
    highlighted: false,
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com",
    icon: `${ASSET_BASE}/icon-pinterest.png`,
    highlighted: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: `${ASSET_BASE}/icon-linkedin.png`,
    highlighted: false,
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 w-full bg-ink">
      <div className="relative mx-auto w-full max-w-[1320px] rounded-2xl bg-ink px-5 py-10 sm:px-8 lg:px-0">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex max-w-[288px] flex-col gap-6">
            <Link
              href="/"
              aria-label="HireLoop home"
              className="w-fit rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Image
                src={logoImage}
                alt="HireLoop"
                width={154}
                height={44}
                className="h-11 w-auto"
              />
            </Link>
            <p className="font-heading text-[15px] font-normal leading-[1.9] text-white/50 lg:text-[16px]">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:w-[632px] lg:gap-x-[72px]">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col gap-6">
                <p className="font-label text-[18px] font-medium leading-[1.4] text-[#5c53fe]">
                  {column.title}
                </p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-heading text-[15px] font-normal leading-[1.9] text-[#d0d5dd]/70 transition-colors hover:text-[#d0d5dd] lg:text-[16px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[72px] flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex items-center gap-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`HireLoop on ${social.label}`}
                  className={`flex size-10 items-center justify-center rounded-lg transition-opacity hover:opacity-80 ${
                    social.highlighted ? "bg-primary" : "bg-white/5"
                  }`}
                >
                  <Image
                    src={social.icon}
                    alt=""
                    width={96}
                    height={96}
                    className="size-6"
                    unoptimized
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2 font-heading text-sm font-normal leading-[1.9] text-[#acabb2] sm:flex-row sm:items-center sm:gap-6 lg:text-[16px]">
            <p>Terms &amp; Policy - Privacy Guideline</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-black/50"
        />
      </div>
    </footer>
  );
}
