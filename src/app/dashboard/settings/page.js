import AccountSettings from "../../_components/pages/account-settings";

export const metadata = {
  title: "Settings — HireLoop",
};

const PROFILE = {
  name: "Jane Doe",
  email: "jane.doe@example.com",
  headline: "Senior UX/UI Designer",
  bio: "Passionate designer with 5+ years of experience crafting user-centric digital experiences for SaaS products and marketplaces.",
  skills: ["Figma", "UI Design", "Prototyping"],
  resumeName: "Jane_Doe_Resume_2023.pdf",
  resumeMeta: "Last updated 2 days ago • 1.2 MB",
};

export default function SeekerSettingsPage() {
  return <AccountSettings profile={PROFILE} />;
}
