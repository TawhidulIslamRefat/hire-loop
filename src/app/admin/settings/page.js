import AccountSettings from "../../_components/pages/account-settings";

export const metadata = {
  title: "Admin Settings — HireLoop",
};

const PROFILE = {
  name: "Alex Rivera",
  email: "alex.rivera@hireloop.com",
  headline: "Platform Administrator",
  bio: "Operating the HireLoop marketplace: trust & safety, growth analytics and platform operations.",
  skills: ["Operations", "Trust & Safety", "Analytics"],
  resumeName: "Alex_Rivera_Profile.pdf",
  resumeMeta: "Last updated 3 weeks ago • 620 KB",
};

export default function AdminSettingsPage() {
  return <AccountSettings profile={PROFILE} />;
}
