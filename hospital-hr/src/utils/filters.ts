import { Employee } from "@/types/employee";

export interface EmployeeFilters {
  department: string;
  contractType: string;
  grade: string;
  status: string;
  search: string;
  compliance: string;
}

export const defaultFilters: EmployeeFilters = {
  department: "الكل",
  contractType: "الكل",
  grade: "الكل",
  status: "الكل",
  search: "",
  compliance: "الكل",
};

export const filterEmployees = (employees: Employee[], filters: EmployeeFilters) => {
  return employees.filter((employee) => {
    const matchesDepartment =
      filters.department === "الكل" || employee.department === filters.department;
    const matchesContract =
      filters.contractType === "الكل" || employee.contractType === filters.contractType;
    const matchesGrade = filters.grade === "الكل" || employee.grade === filters.grade;
    const matchesStatus =
      filters.status === "الكل" || employee.employmentStatus === filters.status;
    const matchesCompliance =
      filters.compliance === "الكل" ||
      (filters.compliance === "متوافق" && employee.legalCompliance.compliant) ||
      (filters.compliance === "غير متوافق" && !employee.legalCompliance.compliant);
    const normalizedSearch = filters.search.trim();
    const matchesSearch =
      !normalizedSearch ||
      employee.fullName.includes(normalizedSearch) ||
      employee.id.includes(normalizedSearch) ||
      employee.nationalId.includes(normalizedSearch);

    return (
      matchesDepartment &&
      matchesContract &&
      matchesGrade &&
      matchesStatus &&
      matchesSearch &&
      matchesCompliance
    );
  });
};
