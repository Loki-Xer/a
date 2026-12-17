export type UserRole =
  | "super_admin"
  | "hod"
  | "class_head"
  | "teacher"
  | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  class?: string;
  avatar?: string;
}

export interface AttendanceRecord {
  date: string;
  status: "present" | "absent" | "holiday" | "free";
}

export interface TimetableSlot {
  period: number;
  subject: string;
  teacher: string;
  room: string;
  startTime?: string;
  endTime?: string;
}

export interface DepartmentStats {
  name: string;
  totalStudents: number;
  totalTeachers: number;
  avgAttendance: number;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: string;
  subjects: string[];
  isHod?: boolean;
  isClassHead?: string; // class name if class head
}

export interface ClassInfo {
  id: string;
  name: string;
  department: string;
  classHead?: string; // teacher id
  teacherIds: string[];
  studentIds: string[];
  isArchived?: boolean;
  semester?: string;
  semesterStart?: string;
  semesterEnd?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  department: string;
  class: string;
  attendance: number;
  phone?: string;
  guardian?: string;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  hod: "HOD",
  class_head: "Class Head",
  teacher: "Teacher",
  student: "Student",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  super_admin: "bg-destructive text-destructive-foreground",
  hod: "bg-info text-info-foreground",
  class_head: "bg-warning text-warning-foreground",
  teacher: "bg-primary text-primary-foreground",
  student: "bg-success text-success-foreground",
};
