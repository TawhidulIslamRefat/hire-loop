import AppShell from "../_components/dashboard/app-shell";

export const metadata = {
  title: "Recruiter Dashboard — HireLoop",
};

const NAV = [
  { label: "Dashboard", href: "/recruiter", icon: "dashboard" },
  { label: "Add Job", href: "/recruiter/jobs/new", icon: "plus" },
  { label: "Manage Jobs", href: "/recruiter/jobs", icon: "briefcase" },
  { label: "Applications", href: "/recruiter/applications", icon: "file" },
  { label: "Settings", href: "/recruiter/settings", icon: "settings" },
];

const IDENTITY = {
  name: "Alex Sterling",
  subtitle: "Recruiter",
  badge: "Premium",
};

export default function RecruiterLayout({ children }) {
  return (
    <AppShell
      nav={NAV}
      identity={IDENTITY}
      role="recruiter"
      showHeader={false}
      identityPosition="top"
    >
      {children}
    </AppShell>
  );
}
