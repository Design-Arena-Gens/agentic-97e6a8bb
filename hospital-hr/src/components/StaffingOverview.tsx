import { staffingGaps, staffingTargets } from "@/data/seed";

export function StaffingOverview() {
  const totalRequired = staffingTargets.reduce((sum, target) => sum + target.required, 0);
  const totalCurrent = staffingTargets.reduce((sum, target) => sum + target.current, 0);
  const coverage = Math.round((totalCurrent / totalRequired) * 100);

  return (
    <section className="grid gap-4">
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-slate-800">المواءمة مع الهيكل التنظيمي</h2>
          <div className="flex gap-2 text-xs text-slate-600">
            <span>الإجمالي المطلوب: {totalRequired} موظف</span>
            <span>القوة الحالية: {totalCurrent} موظف</span>
            <span>نسبة التغطية: %{coverage}</span>
          </div>
        </header>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {staffingTargets.map((target) => {
            const departmentCoverage = Math.round((target.current / target.required) * 100);
            return (
              <article
                key={target.department}
                className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm"
              >
                <h3 className="text-sm font-semibold text-slate-700">{target.department}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  مطلوب {target.required} | متوفر {target.current}
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                  <div
                    className={`h-full rounded-full ${
                      departmentCoverage >= 100
                        ? "bg-emerald-500"
                        : departmentCoverage >= 80
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    }`}
                    style={{ width: `${Math.min(departmentCoverage, 100)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-600">نسبة التغطية {departmentCoverage}%</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <h3 className="text-sm font-semibold">الفجوات ذات الأولوية</h3>
        <ul className="mt-3 grid gap-2">
          {staffingGaps.map((gap) => (
            <li key={gap.department} className="rounded-lg border border-amber-100 bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-amber-700">{gap.department}</span>
                <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-700">
                  عجز {gap.gap} | أولوية {gap.priority}
                </span>
              </div>
              <p className="mt-2 text-xs text-amber-800">{gap.justification}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
