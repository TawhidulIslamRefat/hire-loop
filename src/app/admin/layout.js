import AppShell from "../_components/dashboard/app-shell";

export const metadata = {
  title: "Admin Console — HireLoop",
};

const NAV = [
  { label: "Dashboard", href: "/admin", icon: "dashboard" },
  { label: "Users", href: "/admin/users", icon: "users" },
  { label: "Companies", href: "/admin/companies", icon: "building" },
  { label: "Jobs", href: "/admin/jobs", icon: "briefcase" },
  { label: "Payments", href: "/admin/payments", icon: "card" },
  { label: "Settings", href: "/admin/settings", icon: "settings" },
];

const IDENTITY = {
  name: "Alex Rivera",
  subtitle: "Super Admin",
};

export default function AdminLayout({ children }) {
  return (
    <AppShell
      nav={NAV}
      identity={IDENTITY}
      role="admin"
      identityPosition="bottom"
      headerVariant="admin"
      searchPlaceholder="Global search..."
    >
      {children}
    </AppShell>
  );
}
