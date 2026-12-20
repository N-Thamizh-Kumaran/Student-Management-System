/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole =
  | "Super Admin"
  | "College Admin"
  | "Principal"
  | "Vice Principal"
  | "HOD"
  | "Faculty"
  | "Accountant"
  | "HR"
  | "Librarian"
  | "Office Staff"
  | "Student"
  | "Parent";

export interface StudentProfile {
  studentId: string;
  rollNumber: string;
  registerNumber: string;
  admissionNumber: string;
  name: string;
  email: string;
  mobile: string;
  department: string;
  course: string;
  semester: number;
  section: string;
  attendancePercentage: number;
  cgpa: number;
  pendingFees: number;
  walletBalance: number;
  fatherName: string;
  motherName: string;
  bloodGroup: string;
  dob: string;
  aadhaar: string;
}

export interface ExamSchedule {
  id: string;
  subjectCode: string;
  subjectName: string;
  date: string;
  timeSlot: string;
  room: string;
  status: "Scheduled" | "Ongoing" | "Completed";
  invigilator: string;
}

export interface ResultRecord {
  subjectCode: string;
  subjectName: string;
  internalMarks: number;
  externalMarks: number;
  totalMarks: number;
  grade: string;
  credits: number;
  status: "Pass" | "Fail";
}

export interface FeeStructure {
  category: string;
  amount: number;
  dueDate: string;
  paidAmount: number;
  status: "Paid" | "Partial" | "Unpaid";
  installmentsCount: number;
}

export interface WalletTransaction {
  id: string;
  title: string;
  amount: number;
  type: "credit" | "debit";
  timestamp: string;
  reference: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  shelfLocation: string;
  status: "Available" | "Issued" | "Reserved";
}

export interface HostelBlock {
  blockName: string;
  roomNumber: string;
  bedType: string;
  occupancy: string;
  status: "Allocated" | "Available";
}

export interface TransportRoute {
  routeId: string;
  routeName: string;
  driverName: string;
  driverPhone: string;
  stops: string[];
  vehicleNo: string;
  status: "On Time" | "Delayed" | "Completed";
}

export interface JobPosting {
  id: string;
  company: string;
  role: string;
  package: string;
  eligibilityCgpa: number;
  driveDate: string;
  applicantsCount: number;
}

export interface EmployeeProfile {
  id: string;
  empId: string;
  name: string;
  designation: string;
  department: string;
  joiningDate: string;
  salary: number;
  status: "Active" | "On Leave" | "Suspended";
}

export interface LeaveRecord {
  id: string;
  applicant: string;
  type: "Casual" | "Medical" | "Earned" | "On Duty";
  startDate: string;
  endDate: string;
  status: "Approved" | "Pending" | "Rejected";
  reason: string;
}

export interface SystemAuditLog {
  id: string;
  user: string;
  role: string;
  module: string;
  action: string;
  previousValue?: string;
  newValue?: string;
  timestamp: string;
  ipAddress: string;
  device: string;
}
