"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import logoImage from "../../../images/logo.png";

const inputClass =
  "h-11 w-full rounded-lg border border-white/10 bg-[#151518] px-3 text-[14px] text-white placeholder:text-white/40 focus:border-primary/60 focus:outline-none";

export default function SignInForm() {
  const router = useRouter();
  const [role, setRole] = useState("seeker");

  const handleSubmit = (event) => {
    event.preventDefault();
    router.push(role === "recruiter" ? "/recruiter" : "/dashboard");
  };

  return (
    <main
      id="main-content"
      className="flex flex-1 items-center bg-ink px-5 pb-20 pt-[132px] sm:px-8 md:pt-[150px] lg:pt-[170px]"
    >
      <div className="mx-auto grid w-full max-w-[1040px] overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f] shadow-[0px_40px_120px_rgba(0,0,0,0.55)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[radial-gradient(120%_120%_at_0%_0%,#2b2470_0%,#0d0d0f_58%)] p-10 lg:flex">
          <Link href="/" aria-label="HireLoop home" className="w-fit">
            <Image
              src={logoImage}
              alt="HireLoop"
              width={154}
              height={44}
              className="h-9 w-auto"
            />
          </Link>

          <div className="flex flex-col gap-6">
            <p className="font-display text-[28px] font-medium leading-[1.25] tracking-[-0.6px] text-white">
              The right role is already looking for you.
            </p>
            <p className="font-heading text-[14px] leading-[1.7] text-white/60">
              Sign in to pick up your matches, applications and saved roles
              right where you left them.
            </p>

            <ul className="flex flex-col gap-3">
              {[
                "Daily AI match brief",
                "Verified salary bands",
                "One-click applications",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 font-heading text-[13px] text-white/70"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-5 items-center justify-center rounded-full bg-primary/20 text-[10px] text-primary"
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="font-heading text-[12px] leading-5 text-white/35">
            Trusted by 50,000+ professionals and 4,281 companies.
          </p>
        </aside>

        <div className="p-7 sm:p-10">
          <h1 className="font-heading text-[28px] font-semibold leading-9 tracking-[-0.6px] text-white">
            Welcome back
          </h1>
          <p className="mt-1.5 font-heading text-[14px] leading-6 text-white/50">
            New to HireLoop?{" "}
            <Link
              href="/get-started"
              className="font-medium text-primary transition-colors hover:text-primary-hover"
            >
              Create a free account
            </Link>
          </p>

          <div
            role="group"
            aria-label="Account type"
            className="mt-7 inline-flex h-10 items-center gap-1 rounded-lg border border-white/10 bg-[#141417] p-1"
          >
            {[
              { id: "seeker", label: "Job Seeker" },
              { id: "recruiter", label: "Recruiter" },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={role === option.id}
                onClick={() => setRole(option.id)}
                className={`inline-flex h-8 items-center rounded-md px-3.5 font-heading text-[12px] font-medium transition-colors ${
                  role === option.id
                    ? "bg-white text-[#0b0b14]"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sign-in-email"
                className="font-heading text-[12px] font-medium text-white/80"
              >
                Email address
              </label>
              <input
                id="sign-in-email"
                type="email"
                required
                autoComplete="email"
                defaultValue="jane.doe@example.com"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="sign-in-password"
                  className="font-heading text-[12px] font-medium text-white/80"
                >
                  Password
                </label>
                <Link
                  href="/contact"
                  className="font-heading text-[11px] text-white/40 transition-colors hover:text-white/70"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="sign-in-password"
                type="password"
                required
                minLength={8}
                autoComplete="current-password"
                defaultValue="hireloop-demo"
                className={inputClass}
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 font-heading text-[12px] text-white/55">
              <input
                type="checkbox"
                defaultChecked
                className="size-4 rounded border-white/20 bg-transparent accent-[#5c53fe]"
              />
              Keep me signed in
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-primary font-ui text-[15px] font-medium text-white shadow-[inset_0px_2px_8px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-primary-hover"
            >
              Sign in to HireLoop
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
            <span className="font-heading text-[10px] uppercase tracking-[0.12em] text-white/35">
              Or continue with
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 font-heading text-[12px] text-white/75 transition-colors hover:bg-white/5"
            >
              <span aria-hidden="true" className="font-semibold text-white">
                G
              </span>
              Google
            </button>
            <button
              type="button"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 font-heading text-[12px] text-white/75 transition-colors hover:bg-white/5"
            >
              <span aria-hidden="true" className="font-semibold text-white">
                in
              </span>
              LinkedIn
            </button>
          </div>

          <p className="mt-6 font-heading text-[10px] leading-5 text-white/35">
            By signing in you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </main>
  );
}
