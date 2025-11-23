import { EmployeeFilters } from "@/utils/filters";

const optionClasses = "rounded-md border border-slate-200 bg-white px-3 py-2 text-sm";

interface FiltersPanelProps {
  filters: EmployeeFilters;
  onChange: (filters: Partial<EmployeeFilters>) => void;
  departments: string[];
  contractTypes: string[];
  grades: string[];
  statuses: string[];
}

export function FiltersPanel({
  filters,
  onChange,
  departments,
  contractTypes,
  grades,
  statuses,
}: FiltersPanelProps) {
  return (
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">القسم</span>
          <select
            className={optionClasses}
            value={filters.department}
            onChange={(event) => onChange({ department: event.target.value })}
          >
            <option value="الكل">الكل</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">نوع التعاقد</span>
          <select
            className={optionClasses}
            value={filters.contractType}
            onChange={(event) => onChange({ contractType: event.target.value })}
          >
            <option value="الكل">الكل</option>
            {contractTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">الفئة الوظيفية</span>
          <select
            className={optionClasses}
            value={filters.grade}
            onChange={(event) => onChange({ grade: event.target.value })}
          >
            <option value="الكل">الكل</option>
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">حالة الموظف</span>
          <select
            className={optionClasses}
            value={filters.status}
            onChange={(event) => onChange({ status: event.target.value })}
          >
            <option value="الكل">الكل</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">الامتثال القانوني</span>
          <select
            className={optionClasses}
            value={filters.compliance}
            onChange={(event) => onChange({ compliance: event.target.value })}
          >
            <option value="الكل">الكل</option>
            <option value="متوافق">متوافق</option>
            <option value="غير متوافق">غير متوافق</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">بحث بالاسم أو الرقم الوطني</span>
          <input
            type="search"
            className={optionClasses}
            placeholder="ابحث..."
            value={filters.search}
            onChange={(event) => onChange({ search: event.target.value })}
          />
        </label>
      </div>
    </div>
  );
}
