"use client";

import { FormEvent, useState } from "react";
import {
  ContractType,
  Department,
  Employee,
  EmploymentStatus,
  Grade,
  ShiftType,
} from "@/types/employee";

interface EmployeeFormProps {
  onSubmit: (employee: Employee) => void;
  nextSequence: number;
}

const shiftOptions: ShiftType[] = ["صباحي", "مسائي", "ليلي"];
const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

const contractTypes: ContractType[] = ["دائمة", "مؤقتة", "عقد تدريب", "دوام جزئي"];
const grades: Grade[] = [
  "طبيب اختصاصي",
  "طبيب عام",
  "ممرض",
  "فني",
  "إداري",
  "عامل دعم",
];
const departments: Department[] = [
  "الشؤون الطبية",
  "التمريض",
  "الخدمات الساندة",
  "الإدارة العامة",
  "الموارد البشرية",
  "الشؤون المالية",
  "الصيانة والسلامة",
  "خدمات المرضى",
];
const statuses: EmploymentStatus[] = [
  "على رأس العمل",
  "في إجازة",
  "موقوف",
  "قيد التقييم",
];

export function EmployeeForm({ onSubmit, nextSequence }: EmployeeFormProps) {
  const [formState, setFormState] = useState({
    fullName: "",
    department: departments[0],
    grade: grades[0],
    contractType: contractTypes[0],
    employmentStatus: statuses[0],
    hireDate: "",
    nationalId: "",
    phone: "",
    email: "",
    complianceNotes: "",
    law12Article: "المادة 14: التعيين والترقية",
    ministerClause: "البند 5.1: إدارة الموارد البشرية",
  });
  const [shiftAssignments, setShiftAssignments] = useState<{ day: string; shift: ShiftType }[]>([
    { day: days[0], shift: "صباحي" },
  ]);
  const [trainings, setTrainings] = useState<{ title: string; completed: boolean; date: string }[]>([
    { title: "قانون علاقات العمل 12", completed: false, date: "" },
  ]);

  const updateForm = (key: keyof typeof formState, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const employee: Employee = {
      id: `EMP-${new Date().getFullYear()}-${String(nextSequence).padStart(3, "0")}`,
      fullName: formState.fullName.trim(),
      department: formState.department as Department,
      grade: formState.grade as Grade,
      contractType: formState.contractType as ContractType,
      employmentStatus: formState.employmentStatus as EmploymentStatus,
      hireDate: formState.hireDate,
      nationalId: formState.nationalId,
      phone: formState.phone,
      email: formState.email || undefined,
      shiftAssignments,
      trainings: trainings.map((training) => ({
        title: training.title,
        completed: training.completed,
        date: training.date || undefined,
      })),
      legalCompliance: {
        law12Article: formState.law12Article,
        minister133Clause: formState.ministerClause,
        notes: formState.complianceNotes,
        compliant: !trainings.some((training) => training.title === "قانون علاقات العمل 12" && !training.completed)
          && formState.complianceNotes.trim().length > 0,
      },
    };

    onSubmit(employee);

    setFormState({
      fullName: "",
      department: departments[0],
      grade: grades[0],
      contractType: contractTypes[0],
      employmentStatus: statuses[0],
      hireDate: "",
      nationalId: "",
      phone: "",
      email: "",
      complianceNotes: "",
      law12Article: "المادة 14: التعيين والترقية",
      ministerClause: "البند 5.1: إدارة الموارد البشرية",
    });
    setShiftAssignments([{ day: days[0], shift: "صباحي" }]);
    setTrainings([{ title: "قانون علاقات العمل 12", completed: false, date: "" }]);
  };

  const updateShift = (index: number, key: "day" | "shift", value: string) => {
    setShiftAssignments((prev) =>
      prev.map((assignment, assignmentIndex) =>
        assignmentIndex === index
          ? { ...assignment, [key]: key === "shift" ? (value as ShiftType) : value }
          : assignment,
      ),
    );
  };

  const updateTraining = (
    index: number,
    key: "title" | "completed" | "date",
    value: string | boolean,
  ) => {
    setTrainings((prev) =>
      prev.map((training, trainingIndex) =>
        trainingIndex === index ? { ...training, [key]: value } : training,
      ),
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">الاسم الكامل</span>
          <input
            required
            value={formState.fullName}
            onChange={(event) => updateForm("fullName", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
            placeholder="اسم الموظف"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">الرقم الوطني</span>
          <input
            required
            value={formState.nationalId}
            onChange={(event) => updateForm("nationalId", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
            placeholder="000000000000"
            maxLength={12}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">القسم</span>
          <select
            value={formState.department}
            onChange={(event) => updateForm("department", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">الفئة الوظيفية</span>
          <select
            value={formState.grade}
            onChange={(event) => updateForm("grade", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
          >
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">نوع التعاقد</span>
          <select
            value={formState.contractType}
            onChange={(event) => updateForm("contractType", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
          >
            {contractTypes.map((contractType) => (
              <option key={contractType} value={contractType}>
                {contractType}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">حالة الموظف</span>
          <select
            value={formState.employmentStatus}
            onChange={(event) => updateForm("employmentStatus", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">تاريخ المباشرة</span>
          <input
            type="date"
            required
            value={formState.hireDate}
            onChange={(event) => updateForm("hireDate", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">رقم الهاتف</span>
          <input
            required
            value={formState.phone}
            onChange={(event) => updateForm("phone", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
            placeholder="091-0000000"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">البريد الإلكتروني (اختياري)</span>
          <input
            type="email"
            value={formState.email}
            onChange={(event) => updateForm("email", event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2"
            placeholder="name@hospital.ly"
          />
        </label>
      </div>

      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700">التوزيع الزمني للدوام</h3>
          <button
            type="button"
            onClick={() =>
              setShiftAssignments((prev) => [...prev, { day: days[0], shift: "صباحي" }])
            }
            className="rounded-md border border-slate-200 px-3 py-1 text-xs text-slate-600"
          >
            إضافة وردية
          </button>
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {shiftAssignments.map((assignment, index) => (
            <div key={`${assignment.day}-${index}`} className="flex items-center gap-2">
              <select
                value={assignment.day}
                onChange={(event) => updateShift(index, "day", event.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
              >
                {days.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <select
                value={assignment.shift}
                onChange={(event) => updateShift(index, "shift", event.target.value)}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
              >
                {shiftOptions.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700">الدورات والتدريب</h3>
          <button
            type="button"
            onClick={() =>
              setTrainings((prev) => [...prev, { title: "", completed: false, date: "" }])
            }
            className="rounded-md border border-slate-200 px-3 py-1 text-xs text-slate-600"
          >
            إضافة تدريب
          </button>
        </div>
        <div className="grid gap-2">
          {trainings.map((training, index) => (
            <div key={`training-${index}`} className="grid gap-2 md:grid-cols-4">
              <input
                className="rounded-md border border-slate-200 px-3 py-2 text-sm md:col-span-2"
                placeholder="عنوان التدريب"
                value={training.title}
                onChange={(event) => updateTraining(index, "title", event.target.value)}
              />
              <select
                className="rounded-md border border-slate-200 px-3 py-2 text-sm"
                value={training.completed ? "مكتمل" : "غير مكتمل"}
                onChange={(event) => updateTraining(index, "completed", event.target.value === "مكتمل")}
              >
                <option value="مكتمل">مكتمل</option>
                <option value="غير مكتمل">غير مكتمل</option>
              </select>
              <input
                type="date"
                className="rounded-md border border-slate-200 px-3 py-2 text-sm"
                value={training.date}
                onChange={(event) => updateTraining(index, "date", event.target.value)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <h3 className="text-sm font-semibold text-slate-700">الامتثال للقانون والهيكل التنظيمي</h3>
        <div className="grid gap-2 md:grid-cols-3">
          <input
            className="rounded-md border border-slate-200 px-3 py-2 text-sm"
            value={formState.law12Article}
            onChange={(event) => updateForm("law12Article", event.target.value)}
            placeholder="أشر إلى المادة ذات الصلة من القانون 12 لسنة 2010"
          />
          <input
            className="rounded-md border border-slate-200 px-3 py-2 text-sm"
            value={formState.ministerClause}
            onChange={(event) => updateForm("ministerClause", event.target.value)}
            placeholder="أشر إلى البند من قرار 133 لسنة 2019"
          />
          <textarea
            className="rounded-md border border-slate-200 px-3 py-2 text-sm md:col-span-3"
            value={formState.complianceNotes}
            onChange={(event) => updateForm("complianceNotes", event.target.value)}
            placeholder="ملاحظات حول كيفية توافق الوظيفة مع التشريعات المنظمة"
            rows={3}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          حفظ الموظف
        </button>
      </div>
    </form>
  );
}
