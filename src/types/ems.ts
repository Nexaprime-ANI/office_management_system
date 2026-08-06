import { z } from 'zod';

export type UserRole = 'ADMIN' | 'EMPLOYEE';

export interface UserSession {
  id: string;
  email?: string;
  empId?: string;
  name: string;
  role: UserRole;
  orgId: string;
  orgName: string;
  departmentName?: string;
  designation?: string;
  profilePic?: string;
}

export interface Organization {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  logo?: string;
  workingHours: number;
  totalPaidLeaves: number;
  totalCasualLeaves: number;
  totalMedicalLeaves: number;
  createdAt: string;
}

export interface Department {
  id: string;
  orgId: string;
  name: string;
  code: string;
  description?: string;
  headName?: string;
  employeeCount: number;
  createdAt: string;
}

export interface Designation {
  id: string;
  orgId: string;
  title: string;
  departmentId: string;
  departmentName: string;
  level: string;
}

export interface Employee {
  id: string;
  orgId: string;
  empId: string; // e.g. EMP0001
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  departmentName: string;
  designation: string;
  joiningDate: string;
  address: string;
  profilePic?: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  rawInitialPassword?: string;
  leaveBalance: {
    casual: number;
    medical: number;
    paid: number;
  };
  createdAt: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'On Leave' | 'Working' | 'Completed Shift' | 'Late Entry';

export interface AttendanceRecord {
  id: string;
  orgId: string;
  empId: string;
  empName: string;
  departmentName: string;
  date: string; // YYYY-MM-DD
  punchIn: string; // ISO string
  punchOut?: string | null; // ISO string
  workedHours: number; // e.g. 8.5
  regularHours: number; // max 8
  overtime: number; // max worked - 8
  status: AttendanceStatus;
}

export type LeaveType = 'Casual' | 'Medical' | 'Paid';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  orgId: string;
  empId: string;
  empName: string;
  departmentName: string;
  leaveType: LeaveType;
  reason: string;
  fromDate: string; // YYYY-MM-DD
  toDate: string; // YYYY-MM-DD
  totalDays: number;
  isHalfDay?: boolean;
  status: LeaveStatus;
  appliedOn: string;
  actionReason?: string;
}

export interface AdminDashboardMetrics {
  totalEmployees: number;
  presentToday: number;
  absentToday: number;
  onLeave: number;
  pendingLeaves: number;
  totalDepartments: number;
  averageWorkingHours: number;
  attendancePercentage: number;
}

export interface TodayEmployeeStatus {
  empId: string;
  empName: string;
  departmentName: string;
  designation: string;
  status: AttendanceStatus;
  punchIn?: string;
  punchOut?: string;
  workedHours?: number;
}

// Zod Schemas for Validation
export const OrgRegisterSchema = z.object({
  name: z.string().min(2, 'Organization name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().min(7, 'Valid phone number is required'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  workingHours: z.number().min(1, 'Target working hours must be greater than 0').max(24, 'Cannot exceed 24 hours'),
  totalPaidLeaves: z.number().min(0, 'Cannot be negative'),
  totalCasualLeaves: z.number().min(0, 'Cannot be negative'),
  totalMedicalLeaves: z.number().min(0, 'Cannot be negative'),
});

export const OrgLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const EmpLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const AddEmployeeSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email address required'),
  phone: z.string().min(7, 'Valid phone number required'),
  departmentId: z.string().min(1, 'Department selection required'),
  designation: z.string().min(1, 'Designation is required'),
  joiningDate: z.string().min(1, 'Joining date required'),
  address: z.string().optional(),
});

export const DepartmentSchema = z.object({
  name: z.string().min(2, 'Department name is required'),
  code: z.string().min(2, 'Code is required (e.g. HR, IT)'),
  description: z.string().optional(),
  headName: z.string().optional(),
});

export const DesignationSchema = z.object({
  title: z.string().min(2, 'Designation title is required'),
  departmentId: z.string().min(1, 'Department is required'),
  level: z.string().optional(),
});

export const LeaveRequestSchema = z.object({
  leaveType: z.enum(['Casual', 'Medical', 'Paid']),
  reason: z.string().min(5, 'Please provide a clear reason for leave (min 5 chars)'),
  fromDate: z.string().min(1, 'From date is required'),
  toDate: z.string().min(1, 'To date is required'),
  isHalfDay: z.boolean().optional(),
});

export const ProfileUpdateSchema = z.object({
  phone: z.string().min(7, 'Valid phone number is required'),
  address: z.string().min(5, 'Address is required'),
  profilePic: z.string().optional(),
});

export const OrgProfileUpdateSchema = z.object({
  name: z.string().min(2, 'Organization name required'),
  phone: z.string().min(7, 'Phone number required'),
  address: z.string().min(5, 'Address required'),
  logo: z.string().optional(),
});
