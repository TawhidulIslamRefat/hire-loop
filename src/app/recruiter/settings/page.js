import AccountSettings from "../../_components/pages/account-settings";

export const metadata = {
  title: "Recruiter Settings — HireLoop",
};

const PROFILE = {
  name: "Alex Sterling",
  email: "alex.sterling@hirepulse.network",
  headline: "Senior Technical Recruiter",
  bio: "Recruiter helping engineering teams hire thoughtful builders. I focus on candidate experience, structured interviews and transparent processes.",
  skills: ["Sourcing", "Interviewing", "Employer Branding"],
  resumeName: "Alex_Sterling_Resume.pdf",
  resumeMeta: "Last updated 1 week ago • 840 KB",
};

export default function RecruiterSettingsPage() {
  return <AccountSettings profile={PROFILE} />;
}
