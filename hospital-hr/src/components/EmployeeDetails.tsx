import { Employee } from "@/types/employee";

interface EmployeeDetailsProps {
  employee: Employee | null;
}

export function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  if (!employee) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
        اختر موظفاً من الجدول لمراجعة تفاصيله التنظيمية والقانونية.
      </div>
    );
  }

  return (
    <section className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-800">{employee.fullName}</h2>
          <p className="text-sm text-slate-500">
            {employee.grade} · {employee.department}
          </p>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            {employee.contractType}
          </span>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
            {employee.employmentStatus}
          </span>
        </div>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        <article className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">
          <h3 className="text-sm font-semibold text-slate-700">معلومات الاتصال</h3>
          <p className="mt-2">الرقم الوطني: {employee.nationalId}</p>
          <p>الهاتف: {employee.phone}</p>
          {employee.email && <p>البريد: {employee.email}</p>}
          <p>تاريخ المباشرة: {employee.hireDate}</p>
        </article>

        <article className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">
          <h3 className="text-sm font-semibold text-slate-700">توزيع الدوام</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {employee.shiftAssignments.map((assignment) => (
              <li
                key={`${employee.id}-${assignment.day}-${assignment.shift}`}
                className="rounded-full bg-white px-3 py-1"
              >
                {assignment.day} · {assignment.shift}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600">
        <h3 className="text-sm font-semibold text-slate-700">التدريب وبناء القدرات</h3>
        <ul className="mt-2 grid gap-2 md:grid-cols-2">
          {employee.trainings.map((training) => (
            <li
              key={`${employee.id}-${training.title}`}
              className="flex items-center justify-between rounded-md bg-white px-3 py-2"
            >
              <span>{training.title}</span>
              <span
                className={`rounded-full px-2 py-1 ${
                  training.completed ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                }`}
              >
                {training.completed ? "مكتمل" : "قيد الإكمال"}
              </span>
            </li>
          ))}
        </ul>
      </article>

      <article className="rounded-lg border border-slate-100 bg-white p-3 text-xs">
        <h3 className="text-sm font-semibold text-slate-700">الامتثال للقوانين والهيكل التنظيمي</h3>
        <p className="mt-2 text-slate-600">{employee.legalCompliance.notes}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1">{employee.legalCompliance.law12Article}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            {employee.legalCompliance.minister133Clause}
          </span>
          <span
            className={`rounded-full px-3 py-1 font-semibold ${
              employee.legalCompliance.compliant
                ? "bg-emerald-100 text-emerald-700"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {employee.legalCompliance.compliant ? "متوافق" : "يتطلب إجراء تصحيحي"}
          </span>
        </div>
      </article>
    </section>
  );
}
