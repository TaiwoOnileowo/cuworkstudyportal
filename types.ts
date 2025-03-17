import { Attachment } from "airtable";

export interface StudentData {
  id: string;
  matricNumber: string;
  fullName: string;
  accountNumber: string;
  bankName: string;
  placementOffice: string;
  applicationId: string;
}

export interface User {
  id: string;
  recordId: string;
  email: string;
  name: string;
}

export interface Attendance {
  week: number;
  hours: number;
  weekStart?: string;
  weekEnd?: string;
  status: string;
  image: any;
}

export type AttendanceReturnType = Attendance[] | AttendanceStreak[];

export interface AttendanceStreak {
  week: number;
  completed: boolean;
  status: string;
  weekStart: string;
  weekEnd: string;
}

export interface HomeAnalytics {
  totalHours: number;
  totalEarnings: number;
}

export type AttendanceAnalytics = {
  currentStreak: number;
  approvedSubmissions: number;
  pendingSubmissions: number;
  nextSubmissionDate?: string;
};
