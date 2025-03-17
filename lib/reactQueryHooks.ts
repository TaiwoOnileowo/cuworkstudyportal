"use client";
import {
  Attendance,
  AttendanceAnalytics,
  AttendanceReturnType,
  HomeAnalytics,
  StudentData,
} from "@/types";
import { useQuery } from "@tanstack/react-query";
import { getAttendance } from "./actions/attendance.action";
import { fetchProfileData } from "./actions/user.action";
import {
  getAttendanceAnalytics,
  getHomeAnalytics,
} from "./actions/analytics.action";

//Queries
export const useGetProfileData = (studentId: string) => {
  return useQuery<StudentData>({
    queryKey: ["student-profile", studentId],
    queryFn: () => fetchProfileData(studentId),
    staleTime: Infinity,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useGetAttendance = (studentId: string) => {
  return useQuery<AttendanceReturnType>({
    queryKey: ["student-attendance", studentId],
    queryFn: () => getAttendance(studentId, { type: "detailed" }),
    staleTime: Infinity,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useGetAttendanceStreak = (studentId: string) => {
  return useQuery({
    queryKey: ["student-attendance-streak", studentId],
    queryFn: () => getAttendance(studentId, { type: "streak" }),
    staleTime: Infinity,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useGetHomeAnalytics = (studentId: string) => {
  return useQuery<HomeAnalytics>({
    queryKey: ["home-analytics", studentId],
    queryFn: () => getHomeAnalytics(studentId),
    staleTime: Infinity,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useGetAttendanceAnalytics = (studentId: string) => {
  return useQuery<AttendanceAnalytics>({
    queryKey: ["student-attendance-analytics", studentId],
    queryFn: () => getAttendanceAnalytics(studentId),
    staleTime: Infinity,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
