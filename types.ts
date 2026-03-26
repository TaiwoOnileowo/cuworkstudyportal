export interface StudentData {
  id: string;
  matricNumber: string;
  fullName: string;
  accountNumber: string;
  bankName: string;
  placementOffice: string;
  applicationId: string;
  accountName: string;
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
export interface PrintJobFile {
  name: string;
  size: number;

  url?: string | null;
  content: Buffer | null;

  spec: Spec;
  cost: number;
  totalPages: number;
  type: string;
  id?: string;
  totalSheets: number;
  loading?: boolean;
}

export interface Spec {
  copies: number;
  color: "bw" | "color";
  paperType: string;
  orientation: "portrait" | "landscape";
  pages: string;
  frontAndBack: boolean;
  binding: boolean;
  sizing: "fill" | "fit";
}

export interface StudentPlacementData {
  matricNumber: string;
  fullName: string;
  program: string;
  level: string;
  placement: string;
  recordId: string;
  applicationStatus?: string;
  hasPlacementLetter?: boolean;
}

export interface PlacementLetter {
  matricNo: string;
  url: string;
  fileName: string;
}
