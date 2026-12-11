import AppShell from "../_components/dashboard/app-shell";

export const metadata = {
  title: "Seeker Dashboard — HireLoop",
};

const NAV = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Jobs", href: "/jobs", icon: "briefcase" },
  { label: "Saved Jobs", href: "/dashboard/saved-jobs", icon: "bookmark" },
  { label: "Applications", href: "/dashboard/applications", icon: "file" },
  { label: "Billing", href: "/dashboard/billing", icon: "card" },
  { label: "Settings", href: "/dashboard/settings", icon: "settings" },
];

const IDENTITY = {
  name: "Seeker Portal",
  subtitle: "Professional Tier",
};

export default function DashboardLayout({ children }) {
  return (
    <AppShell
      nav={NAV}
      identity={IDENTITY}
      role="seeker"
      searchPlaceholder="Search for opportunities..."
    >
      {children}
    </AppShell>
  );
}
