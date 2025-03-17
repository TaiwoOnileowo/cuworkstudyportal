"use server";

import { AttendanceAnalytics, HomeAnalytics } from "@/types";
import { base } from "../airtable";
import { generateAttendanceDates } from "@/utils/attendance";

const PAY_PER_HOUR = 800;
export const getHomeAnalytics = async (
  studentId: string
): Promise<HomeAnalytics> => {
  return new Promise((resolve, reject) => {
    base("Attendance")
      .select({
        filterByFormula: `AND({Student} = "${studentId}", {Status} = "Approved")`,
      })
      .firstPage((err, records) => {
        if (err) {
          reject(err);
          return;
        }
        if (!records || records.length === 0) {
          resolve({
            totalHours: 0,
            totalEarnings: 0,
          });
          return;
        }

        const totalHours = records.reduce(
          (acc, record) => acc + (record.get("Hours") as number),
          0
        );
        resolve({
          totalHours,
          totalEarnings: totalHours * PAY_PER_HOUR,
        });
        return;
      });
  });
};

export const getAttendanceAnalytics = async (
  studentId: string
): Promise<AttendanceAnalytics> => {
  const generateDates = generateAttendanceDates();

  return new Promise((resolve, reject) => {
    base("Attendance")
      .select({
        filterByFormula: `{Student} = "${studentId}"`,
        sort: [{ field: "Week", direction: "asc" }],
      })
      .firstPage((err, records) => {
        if (err) {
          reject(err);
          return;
        }

        // If no records found
        if (!records || records.length === 0) {
          resolve({
            currentStreak: 0,
            approvedSubmissions: 0,
            pendingSubmissions: 0,
            nextSubmissionDate: undefined,
          });
          return;
        }

        // Count submissions by status
        const approvedSubmissions = records.filter(
          (record) => record.get("Status") === "Approved"
        ).length;

        const pendingSubmissions = records.filter(
          (record) => record.get("Status") === "Pending"
        ).length;

        // Calculate current streak
        const sortedRecords = Array.from(records).sort(
          (a, b) => (a.get("Week") as number) - (b.get("Week") as number)
        );

        let currentStreak = 0;
        for (let i = sortedRecords.length - 1; i >= 0; i--) {
          if (sortedRecords[i].get("Status") === "Approved") {
            currentStreak++;
          } else {
            break;
          }
        }

        // Find next submission date
        const lastWeek = Math.max(
          ...records.map((record) => record.get("Week") as number)
        );
        const nextWeek = lastWeek + 1;
        const nextSubmissionDate = generateDates(nextWeek).weekStart;

        resolve({
          currentStreak,
          approvedSubmissions,
          pendingSubmissions,
          nextSubmissionDate,
        });
      });
  });
};
