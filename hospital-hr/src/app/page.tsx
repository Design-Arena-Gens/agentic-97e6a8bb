"use client";

import { useMemo, useState } from "react";
import { employees as seedEmployees } from "@/data/seed";
import { Employee } from "@/types/employee";
import { defaultFilters, filterEmployees, EmployeeFilters } from "@/utils/filters";
import { ComplianceSummary } from "@/components/ComplianceSummary";
import { EmployeeDetails } from "@/components/EmployeeDetails";
import { EmployeeForm } from "@/components/EmployeeForm";
import { EmployeeTable } from "@/components/EmployeeTable";
import { FiltersPanel } from "@/components/FiltersPanel";
import { LegalGuidelines } from "@/components/LegalGuidelines";
import { StaffingOverview } from "@/components/StaffingOverview";

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>(seedEmployees);
  const [filters, setFilters] = useState<EmployeeFilters>(defaultFilters);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    seedEmployees[0] ?? null,
  );

  const filteredEmployees = useMemo(
    () => filterEmployees(employees, filters),
    [employees, filters],
  );

  const nonCompliantEmployees = useMemo(
    () => employees.filter((employee) => !employee.legalCompliance.compliant),
    [employees],
  );

  const sequence = employees.length + 1;

  const departments = Array.from(new Set(employees.map((employee) => employee.department)));
  const contractTypes = Array.from(new Set(employees.map((employee) => employee.contractType)));
  const grades = Array.from(new Set(employees.map((employee) => employee.grade)));
  const statuses = Array.from(new Set(employees.map((employee) => employee.employmentStatus)));

  const handleFiltersChange = (partial: Partial<EmployeeFilters>) => {
    setFilters((previous) => ({ ...previous, ...partial }));
  };

  const handleEmployeeCreated = (employee: Employee) => {
    setEmployees((previous) => [...previous, employee]);
    setSelectedEmployee(employee);
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6">
      <header className="flex flex-col gap-3 rounded-3xl bg-gradient-to-l from-emerald-700 via-emerald-600 to-emerald-500 p-6 text-white shadow-lg">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest">Hospital HR</span>
          <h1 className="text-2xl font-bold md:text-3xl">
            منصة إدارة الموارد البشرية للمستشفى العام وفق التشريعات الليبية
          </h1>
        </div>
        <p className="max-w-4xl text-sm leading-6 text-emerald-100">
          يضمن النظام توافق سجلات الموظفين مع قانون علاقات العمل رقم 12 لسنة 2010 وقرار وزير الصحة رقم
          133 لسنة 2019، مع أدوات لمراقبة التوزيع الوظيفي، التعاقدات، وجدولة المناوبات والتدريب.
        </p>
      </header>

      <ComplianceSummary employees={employees} />

      <section className="grid gap-4 rounded-3xl bg-white p-5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">سجل العاملين المعتمد</h2>
            <p className="text-sm text-slate-500">
              استعرض وفلتر الموظفين وفق المتطلبات القانونية والهيكلية، واضغط على أي سجل لعرض التفاصيل.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-1 text-xs text-slate-600">
            إجمالي السجلات: {employees.length}
          </span>
        </div>

        <FiltersPanel
          filters={filters}
          onChange={handleFiltersChange}
          departments={departments}
          contractTypes={contractTypes}
          grades={grades}
          statuses={statuses}
        />

        <EmployeeTable
          employees={filteredEmployees}
          onSelect={(employee) => setSelectedEmployee(employee)}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <EmployeeDetails employee={selectedEmployee} />
        <div className="flex flex-col gap-4">
          <LegalGuidelines />
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
            <h3 className="text-sm font-semibold">الموظفون الذين يحتاجون لتسوية الأوضاع</h3>
            <ul className="mt-3 grid gap-2">
              {nonCompliantEmployees.length === 0 && (
                <li className="rounded-lg border border-rose-100 bg-white px-3 py-2 text-rose-700">
                  جميع السجلات متوافقة مع التشريعات الحالية.
                </li>
              )}
              {nonCompliantEmployees.map((employee) => (
                <li
                  key={employee.id}
                  className="rounded-lg border border-rose-100 bg-white p-3 text-xs text-rose-700"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">{employee.fullName}</span>
                    <span className="rounded-full bg-rose-100 px-2 py-1">{employee.department}</span>
                  </div>
                  <p className="mt-2 leading-5">{employee.legalCompliance.notes}</p>
                  <p className="mt-2 text-[11px] text-rose-500">
                    {employee.legalCompliance.law12Article} · {employee.legalCompliance.minister133Clause}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <StaffingOverview />

      <section className="grid gap-4 rounded-3xl bg-white p-5 shadow-lg">
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-slate-800">تسجيل موظف جديد</h2>
          <p className="text-sm text-slate-500">
            قم بإضافة موظف جديد مع تضمين تفاصيل التعاقد وجدولة الدوام والامتثال القانوني لضمان سلامة
            السجلات.
          </p>
        </div>
        <EmployeeForm onSubmit={handleEmployeeCreated} nextSequence={sequence} />
      </section>
    </main>
  );
}
