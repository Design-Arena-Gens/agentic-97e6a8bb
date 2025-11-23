import { Employee } from "@/types/employee";

interface ComplianceSummaryProps {
  employees: Employee[];
}

export function ComplianceSummary({ employees }: ComplianceSummaryProps) {
  const compliantCount = employees.filter((employee) => employee.legalCompliance.compliant).length;
  const nonCompliantCount = employees.length - compliantCount;
  const permanentContracts = employees.filter((employee) => employee.contractType === "دائمة").length;
  const temporaryContracts = employees.filter((employee) => employee.contractType === "مؤقتة").length;
  const trainingGaps = employees.filter((employee) =>
    employee.trainings.some((training) => training.title === "قانون علاقات العمل 12" && !training.completed),
  ).length;

  return (
    <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <h3 className="text-sm font-semibold text-emerald-800">التوافق الكامل</h3>
        <p className="mt-2 text-2xl font-bold text-emerald-700">{compliantCount}</p>
        <p className="text-xs text-emerald-700">موظف يمتثلون للقانون 12/2010 وقرار 133/2019</p>
      </div>
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
        <h3 className="text-sm font-semibold text-rose-800">حالات تحتاج للمتابعة</h3>
        <p className="mt-2 text-2xl font-bold text-rose-700">{nonCompliantCount}</p>
        <p className="text-xs text-rose-700">يتطلب تحديث العقود أو التدريب أو استكمال المستندات</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-slate-800">إدارة العقود</h3>
        <p className="mt-2 text-2xl font-bold text-slate-800">{permanentContracts}</p>
        <p className="text-xs text-slate-500">
          دائمة: {permanentContracts} · مؤقتة: {temporaryContracts}
        </p>
        <p className="mt-1 text-[11px] text-slate-400">
          مراقبة المادة 25 للعقود الدائمة والمادة 37 للعقود المؤقتة
        </p>
      </div>
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <h3 className="text-sm font-semibold text-amber-800">فجوة التدريب</h3>
        <p className="mt-2 text-2xl font-bold text-amber-700">{trainingGaps}</p>
        <p className="text-xs text-amber-700">يجب تسجيلهم في دورة قانون علاقات العمل 12</p>
      </div>
    </section>
  );
}
