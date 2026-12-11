"use client";

import { usePathname } from "next/navigation";

import Navbar from "./navbar";

const APP_ROUTES = ["/dashboard", "/recruiter", "/admin"];

export default function SiteNavbar() {
  const pathname = usePathname();
  const isAppRoute = APP_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isAppRoute) return null;

  return <Navbar />;
}
