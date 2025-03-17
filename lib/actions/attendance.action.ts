"use server";

import { Attendance, AttendanceReturnType } from "@/types";
import { base } from "../airtable";
import { generateAttendanceDates } from "@/utils/attendance";

export const createAttendance = async (data: Attendance, recordId: string) => {
  return new Promise<void>((resolve, reject) => {
    base("Attendance").create(
      {
        Week: data.week,
        Hours: data.hours,
        Image: [data.image],
        Student: [recordId],
      },
      (err: any) => {
        if (err) {
          reject(err);
          return;
        }

        resolve();
      }
    );
  });
};

export const getAttendance = async (
  studentId: string,
  options: {
    type?: "detailed" | "streak";
    totalWeeks?: number;
  } = {}
): Promise<AttendanceReturnType> => {
  const { type = "detailed", totalWeeks = 4 } = options;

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

        // If detailed type is requested, return full attendance records
        if (type === "detailed") {
          const formattedAttendance =
            records?.map((record) => {
              const week = record.get("Week") as number;
              const { weekStart, weekEnd } = generateDates(week);

              return {
                id: record.id,
                week,
                hours: record.get("Hours") as number,
                image: record.get("Image") as string,
                status: record.get("Status") as string,
                weekStart,
                weekEnd,
              };
            }) || [];

          resolve(formattedAttendance);
          return;
        }

        // If streak type is requested, generate weekly data
        const existingWeeks = new Set(
          records?.map((record) => record.get("Week") as number) || []
        );

        const weeklyData = Array.from({ length: totalWeeks }, (_, index) => {
          const week = index + 1;
          const { weekStart, weekEnd } = generateDates(week);

          // Determine status and completed flag
          const completed = existingWeeks.has(week);
          const record = completed
            ? records?.find((r) => (r.get("Week") as number) === week)
            : null;

          return {
            week,
            completed,
            status: completed
              ? (record?.get("Status") as string) || "Pending"
              : "Disapproved",
            weekStart,
            weekEnd,
          };
        });

        resolve(weeklyData);
      });
  });
};
