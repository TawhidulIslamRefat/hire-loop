"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import SectionHeading from "./section-heading";
import { ArrowRight } from "./icons";

const ASSET_BASE = "/figma/landing";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    icon: `${ASSET_BASE}/icon-plan-starter.svg`,
    price: { monthly: 0, yearly: 0 },
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
    highlighted: false,
  },
  {
    id: "growth",
    name: "Growth",
    icon: `${ASSET_BASE}/icon-plan-growth.svg`,
    price: { monthly: 17, yearly: 13 },
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    icon: `${ASSET_BASE}/icon-plan-premium.svg`,
    price: { monthly: 99, yearly: 74 },
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
    highlighted: false,
  },
];

const activeToggleClass =
  "bg-white text-[#010103] shadow-[0px_2px_4px_rgba(0,0,0,0.03)]";
const idleToggleClass = "text-white hover:bg-white/5";

function PlanCard({ plan, billing }) {
  return (
    <article
      className={`flex flex-col justify-between gap-12 rounded-3xl border p-6 lg:h-[450px] lg:gap-0 ${
        plan.highlighted
          ? "border-white/20 bg-[#151516] shadow-[inset_0px_0px_32px_0px_rgba(120,120,120,0.25)]"
          : "border-[#f6efe1]/20 bg-[#010103]"
      }`}
    >
      <div className="flex flex-col gap-8">
        <div className="flex w-full items-center gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#595959]/40 p-2">
              <Image
                src={plan.icon}
                alt=""
                width={24}
                height={24}
                className="size-6"
                unoptimized
              />
            </div>
            <h3 className="font-stats text-[22px] font-normal leading-[1.4] tracking-[-0.5px] text-white lg:text-2xl">
              {plan.name}
            </h3>
          </div>
          <p className="flex shrink-0 items-end gap-1 text-white">
            <span className="font-stats text-[32px] font-semibold leading-[1.2] tracking-[-0.8px] lg:text-[40px]">
              ${plan.price[billing]}
            </span>
            <span className="pb-2 font-label text-sm leading-[1.7]">
              /month
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-body text-base font-medium leading-[1.5] tracking-[-0.36px] text-white lg:text-[18px]">
            Start building your insights hub:
          </p>
          <ul className="flex flex-col gap-4">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-[#f6efe1]/10 bg-[#595959]/30 p-1">
                  <Image
                    src={`${ASSET_BASE}/icon-check.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4"
                    unoptimized
                  />
                </span>
                <span className="font-body text-[15px] font-normal leading-[1.7] text-white/70 lg:text-[16px]">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        href={`/get-started?plan=${plan.id}&billing=${billing}`}
        className={`flex h-[55px] w-full items-center justify-between rounded-xl px-6 py-3.5 transition-colors ${
          plan.highlighted
            ? "bg-white text-[#010103] hover:bg-white/90"
            : "bg-[#595959]/50 text-white hover:bg-[#595959]/70"
        }`}
      >
        <span className="font-heading text-base font-semibold leading-[1.7] tracking-[-0.32px]">
          Choose This Plan
        </span>
        <ArrowRight className="size-6" />
      </Link>
    </article>
  );
}

export default function Pricing({ heading = true }) {
  const [billing, setBilling] = useState("monthly");

  return (
    <section
      aria-labelledby={heading ? "pricing-heading" : undefined}
      aria-label={heading ? undefined : "Pricing plans"}
      className={`${heading ? "mt-[18px]" : "mt-0"} w-full bg-ink px-5 py-[72px] text-white sm:px-8 md:px-10 lg:px-[60px] lg:py-[120px]`}
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center">
        {heading ? (
          <SectionHeading
            id="pricing-heading"
            eyebrow="Pricing"
            title="Pay for the leverage, not the listings"
          />
        ) : null}

        <div
          className={`flex w-full flex-col items-center gap-6 ${heading ? "mt-12 lg:mt-16" : ""}`}
        >
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex h-[59px] items-center gap-2 rounded-[36px] border border-[#f6f6f6]/10 bg-white/15 p-2"
          >
            <button
              type="button"
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={`flex h-[43px] items-center justify-center rounded-[40px] border border-[#090a15]/10 px-4 font-body text-base font-medium leading-[1.5] tracking-[-0.36px] transition-colors lg:text-[18px] ${
                billing === "monthly" ? activeToggleClass : idleToggleClass
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={`flex h-[43px] items-center justify-center gap-2 rounded-[40px] border border-[#090a15]/10 pl-3 pr-2 font-body text-base font-medium leading-[1.5] tracking-[-0.36px] transition-colors lg:text-[18px] ${
                billing === "yearly" ? activeToggleClass : idleToggleClass
              }`}
            >
              Yearly
              <span className="flex h-[27px] items-center justify-center rounded-3xl border border-[#7a7b8f]/10 bg-tertiary px-2.5 font-sans text-[13px] font-normal leading-none tracking-[-0.2px] text-white lg:text-[16px]">
                25%
              </span>
            </button>
          </div>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} billing={billing} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
