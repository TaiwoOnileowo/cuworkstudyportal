import { addDays, format } from "date-fns";
export const generateAttendanceDates = (
  startDate: Date = new Date(2026, 9, 12), // October is month 9 (0-based index)
) => {
  return (week: number) => {
    // Calculate the start date for the given week
    const weekStart = addDays(startDate, (week - 1) * 7);
    const weekEnd = addDays(weekStart, 5); // 5 days after start date

    return {
      weekStart: format(weekStart, "dd/MM/yyyy"),
      weekEnd: format(weekEnd, "dd/MM/yyyy"),
    };
  };
};
