import { COMPANIES } from "../../_components/dashboard/data";
import { Icon } from "../../_components/dashboard/icons";
import {
  CompanyMark,
  IconButton,
  PageHeader,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

export default function AdminCompaniesPage() {
  return (
    <>
      <PageHeader
        title="Companies"
        subtitle="Manage employer accounts, job activity and verification status."
        titleClassName="text-[26px] leading-8"
      >
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
        >
          <Icon name="plus" className="size-3.5" />
          Add Company
        </button>
      </PageHeader>

      <div className={cn(tableClasses.wrap, "mt-5")}>
        <table className={cn(tableClasses.table, "min-w-[820px]")}>
          <thead>
            <tr className={tableClasses.headRow}>
              <th className={tableClasses.th}>Company</th>
              <th className={tableClasses.th}>Industry</th>
              <th className={tableClasses.th}>Active Jobs</th>
              <th className={tableClasses.th}>Employees</th>
              <th className={tableClasses.th}>Location</th>
              <th className={cn(tableClasses.th, "text-right")}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {COMPANIES.map((company) => (
              <tr key={company.id} className={tableClasses.row}>
                <td className={tableClasses.td}>
                  <div className="flex items-center gap-3">
                    <CompanyMark name={company.name} />
                    <span className="text-[12px] font-medium text-soft">{company.name}</span>
                  </div>
                </td>
                <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{company.industry}</td>
                <td className={cn(tableClasses.td, "text-[11px] text-soft")}>{company.jobs}</td>
                <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{company.employees}</td>
                <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{company.location}</td>
                <td className={cn(tableClasses.td, "text-right")}>
                  <div className="flex items-center justify-end gap-1.5">
                    <IconButton
                      label={`View ${company.name}`}
                      icon="eye"
                      className="size-7 rounded-md border-transparent bg-transparent"
                    />
                    <IconButton
                      label={`Delete ${company.name}`}
                      icon="trash"
                      className="size-7 rounded-md border-transparent bg-transparent"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
