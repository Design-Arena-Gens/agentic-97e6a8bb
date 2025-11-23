export type ContractType = "دائمة" | "مؤقتة" | "عقد تدريب" | "دوام جزئي";

export type Grade =
  | "طبيب اختصاصي"
  | "طبيب عام"
  | "ممرض"
  | "فني"
  | "إداري"
  | "عامل دعم";

export type Department =
  | "الإدارة العامة"
  | "الشؤون الطبية"
  | "التمريض"
  | "الخدمات الساندة"
  | "الموارد البشرية"
  | "الشؤون المالية"
  | "الصيانة والسلامة"
  | "خدمات المرضى";

export type EmploymentStatus = "على رأس العمل" | "في إجازة" | "موقوف" | "قيد التقييم";

export type ShiftType = "صباحي" | "مسائي" | "ليلي";

export interface ShiftAssignment {
  day: string;
  shift: ShiftType;
}

export interface TrainingRecord {
  title: string;
  completed: boolean;
  date?: string;
}

export interface LegalCompliance {
  law12Article: string;
  minister133Clause: string;
  notes: string;
  compliant: boolean;
}

export interface Employee {
  id: string;
  fullName: string;
  department: Department;
  grade: Grade;
  contractType: ContractType;
  employmentStatus: EmploymentStatus;
  hireDate: string;
  nationalId: string;
  phone: string;
  email?: string;
  shiftAssignments: ShiftAssignment[];
  trainings: TrainingRecord[];
  legalCompliance: LegalCompliance;
}

export interface StaffingTarget {
  department: Department;
  required: number;
  current: number;
}

export interface StaffingGap {
  department: Department;
  gap: number;
  priority: "مرتفعة" | "متوسطة" | "منخفضة";
  justification: string;
}
