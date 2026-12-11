import Link from "next/link";

import { ACTIVITIES } from "../_components/dashboard/data";
import { FloatingAction } from "../_components/dashboard/app-shell";
import { Icon } from "../_components/dashboard/icons";
import { SectionTitle, StatCard } from "../_components/dashboard/ui";

const STATS = [
  { label: "Saved Jobs", value: "12", icon: "bookmark" },
  { label: "Applications Submitted", value: "24", icon: "play" },
  { label: "Interviews Scheduled", value: "3", icon: "calendar" },
  { label: "Offers Received", value: "1", icon: "trophy" },
];

function ActivityText({ activity }) {
  if (!activity.highlight) return activity.text;

  const index = activity.text.indexOf(activity.highlight);
  if (index === -1) return activity.text;

  return (
    <>
      {activity.text.slice(0, index)}
      <span className="text-amber-400">{activity.highlight}</span>
      {activity.text.slice(index + activity.highlight.length)}
    </>
  );
}

export default function SeekerDashboardPage() {
  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <li key={stat.label}>
            <StatCard
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              className="h-full"
            />
          </li>
        ))}
      </ul>

      <section aria-labelledby="recent-activity-heading" className="mt-7">
        <SectionTitle
          action={
            <Link
              href="/dashboard/applications"
              className="text-[11px] text-muted transition-colors hover:text-soft"
            >
              View All Activity
            </Link>
          }
        >
          <span id="recent-activity-heading">Recent Activity</span>
        </SectionTitle>

        <ul className="mt-3.5 flex flex-col gap-2">
          {ACTIVITIES.map((activity) => (
            <li
              key={activity.id}
              className="flex items-center gap-3 rounded-lg border border-hairline bg-elevated px-3.5 py-3"
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-full ${activity.accent}`}
              >
                <Icon name={activity.icon} className="size-4" />
              </span>
              <p className="min-w-0 flex-1 text-[12px] leading-5 text-soft">
                <ActivityText activity={activity} />
              </p>
              <span className="shrink-0 text-[11px] text-muted">{activity.time}</span>
            </li>
          ))}
        </ul>
      </section>

      <FloatingAction href="/jobs" label="Find new jobs" />
    </>
  );
}
