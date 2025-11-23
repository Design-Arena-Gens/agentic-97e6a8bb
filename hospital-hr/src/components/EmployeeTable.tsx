import { Employee } from "@/types/employee";

interface EmployeeTableProps {
  employees: Employee[];
  onSelect: (employee: Employee) => void;
}

export function EmployeeTable({ employees, onSelect }: EmployeeTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
        <thead className="bg-slate-100">
          <tr className="text-right text-xs font-semibold text-slate-600">
            <th className="px-3 py-2">المعرف</th>
            <th className="px-3 py-2">الاسم</th>
            <th className="px-3 py-2">القسم</th>
            <th className="px-3 py-2">الفئة</th>
            <th className="px-3 py-2">نوع التعاقد</th>
            <th className="px-3 py-2">الحالة</th>
            <th className="px-3 py-2">التوافق القانوني</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="cursor-pointer transition hover:bg-slate-50"
              onClick={() => onSelect(employee)}
            >
              <td className="px-3 py-3 font-mono text-xs text-slate-500">
                {employee.id}
              </td>
              <td className="px-3 py-3 font-medium text-slate-800">{employee.fullName}</td>
              <td className="px-3 py-3 text-slate-600">{employee.department}</td>
              <td className="px-3 py-3 text-slate-600">{employee.grade}</td>
              <td className="px-3 py-3 text-slate-600">{employee.contractType}</td>
              <td className="px-3 py-3">
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                  {employee.employmentStatus}
                </span>
              </td>
              <td className="px-3 py-3">
                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    employee.legalCompliance.compliant
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {employee.legalCompliance.compliant ? "متوافق" : "مطلوب إجراء"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {employees.length === 0 && (
        <div className="bg-white py-12 text-center text-sm text-slate-500">
          لا توجد سجلات مطابقة للبحث الحالي.
        </div>
      )}
    </div>
  );
}
