import { Icon } from "../dashboard/icons";
import { Avatar, PageHeader, Panel } from "../dashboard/ui";

const inputClass =
  "h-10 w-full rounded-lg border border-hairline bg-elevated-2 px-3 text-[12px] text-soft placeholder:text-muted focus:border-white/20 focus:outline-none";
const labelClass = "text-[11px] font-medium leading-4 text-soft";

function Field({ id, label, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input id={id} className={inputClass} {...props} />
    </div>
  );
}

export default function AccountSettings({ profile }) {
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your account details and professional profile."
        titleClassName="text-[24px] leading-8"
      />

      <div className="mt-5 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-4">
          <Panel className="p-5">
            <h2 className="text-[18px] font-semibold leading-6 text-soft">Profile Information</h2>

            <div className="mt-5 flex items-center gap-4">
              <Avatar name={profile.name} size="xl" />
              <div>
                <button
                  type="button"
                  className="text-[11px] font-medium text-soft underline-offset-4 hover:underline"
                >
                  Change Avatar
                </button>
                <p className="mt-1 text-[10px] leading-4 text-muted">
                  JPG, GIF or PNG. Max size of 5MB.
                </p>
              </div>
            </div>

            <form className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field id="settings-name" label="Full Name" defaultValue={profile.name} />
              <Field
                id="settings-email"
                label="Email Address"
                type="email"
                defaultValue={profile.email}
              />
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="inline-flex h-8 items-center justify-center rounded-md bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
              >
                Update Profile
              </button>
              <button
                type="button"
                className="inline-flex h-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium text-soft transition-colors hover:bg-white/[0.07]"
              >
                Reset Password
              </button>
            </div>
          </Panel>

          <Panel className="p-5">
            <h2 className="text-[18px] font-semibold leading-6 text-soft">Professional Details</h2>

            <div className="mt-5 flex flex-col gap-4">
              <Field
                id="settings-headline"
                label="Professional Headline"
                defaultValue={profile.headline}
              />

              <div className="flex flex-col gap-1.5">
                <label htmlFor="settings-bio" className={labelClass}>
                  Bio
                </label>
                <textarea
                  id="settings-bio"
                  rows={6}
                  defaultValue={profile.bio}
                  className="w-full resize-none rounded-lg border border-hairline bg-elevated-2 px-3 py-2.5 text-[12px] leading-5 text-soft placeholder:text-muted focus:border-white/20 focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className={labelClass}>Skills</span>
                <div className="flex min-h-10 flex-wrap items-center gap-2 rounded-lg border border-hairline bg-elevated-2 px-2.5 py-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex h-6 items-center gap-1.5 rounded-md border border-hairline bg-white/[0.05] px-2 text-[10px] text-soft"
                    >
                      {skill}
                      <Icon name="x" className="size-2.5 text-muted" />
                    </span>
                  ))}
                  <input
                    aria-label="Add a skill"
                    placeholder="Add a skill..."
                    className="h-6 min-w-[100px] flex-1 bg-transparent text-[11px] text-soft placeholder:text-muted focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="mt-5 inline-flex h-8 items-center justify-center rounded-md bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
            >
              Save Details
            </button>
          </Panel>
        </div>

        <Panel className="p-5">
          <h2 className="text-[18px] font-semibold leading-6 text-soft">Resume</h2>
          <p className="mt-1.5 text-[11px] leading-5 text-muted">
            Upload your most recent resume to enable one-click applications.
          </p>

          <div className="mt-4 flex flex-col items-center justify-center rounded-lg border border-dashed border-white/15 px-4 py-6 text-center">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/[0.05] text-muted">
              <Icon name="file" className="size-4" />
            </span>
            <p className="mt-3 max-w-full truncate text-[11px] font-medium text-soft">
              {profile.resumeName}
            </p>
            <p className="mt-1 text-[10px] text-muted">{profile.resumeMeta}</p>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                className="inline-flex h-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-3 text-[10px] font-medium text-soft transition-colors hover:bg-white/[0.07]"
              >
                Replace
              </button>
              <button
                type="button"
                className="inline-flex h-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-3 text-[10px] font-medium text-muted transition-colors hover:bg-white/[0.07] hover:text-soft"
              >
                Remove
              </button>
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}
