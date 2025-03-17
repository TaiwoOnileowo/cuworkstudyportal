"use client";

import { useState } from "react";
import { format, parse } from "date-fns";
import {
  Calendar,
  ChevronRight,
  FileX,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useGetAttendance } from "@/lib/reactQueryHooks";
import { Attendance } from "@/types";
import AttendanceDetailsPopup from "./AttendanceDetailsPopup";

type MonthlyAttendance = {
  month: string;
  weeks: Attendance[];
};

export default function AttendanceData({ studentId }: { studentId: string }) {
  const [selectedAttendance, setSelectedAttendance] =
    useState<Attendance | null>(null);
  const {
    data: attendanceData,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetAttendance(studentId);

  // Format date for display
  const formatDate = (dateString: string) => {
    try {
      const date = parse(dateString, "dd/MM/yyyy", new Date());
      return format(date, "MMM d, yyyy");
    } catch (error) {
      return dateString;
    }
  };

  // Get month name from date
  const getMonthFromDate = (dateString: string) => {
    try {
      const date = parse(dateString, "dd/MM/yyyy", new Date());
      return format(date, "MMMM yyyy");
    } catch (error) {
      return "Unknown Month";
    }
  };

  // Group weeks by month for display
  const groupByMonth = (): MonthlyAttendance[] => {
    if (!attendanceData || attendanceData.length === 0) return [];

    const grouped: Record<string, Attendance[]> = {};

    attendanceData.forEach((week) => {
      if (week.weekStart) {
        const month = getMonthFromDate(week.weekStart);
        if (!grouped[month]) {
          grouped[month] = [];
        }
        if ("hours" in week && "image" in week) {
          grouped[month].push(week as Attendance);
        }
      }
    });

    return Object.entries(grouped).map(([month, weeks]) => ({
      month,
      weeks,
    }));
  };

  const monthlyData = groupByMonth();

  const openAttendanceDetails = (weekData: Attendance) => {
    setSelectedAttendance(weekData);
  };

  const closeAttendanceDetails = () => {
    setSelectedAttendance(null);
  };

  const navigateAttendance = (direction: "prev" | "next") => {
    if (!selectedAttendance || !attendanceData) return;

    const currentIndex = attendanceData.findIndex(
      (w) => w.week === selectedAttendance.week
    );

    if (currentIndex === -1) return;

    let newIndex;
    if (direction === "next") {
      newIndex = (currentIndex + 1) % attendanceData.length;
    } else {
      newIndex =
        (currentIndex - 1 + attendanceData.length) % attendanceData.length;
    }

    setSelectedAttendance(attendanceData[newIndex] as Attendance);
  };

  // Render loading state
  if (isLoading) {
    return <AttendanceLoadingSkeleton />;
  }

  // Render error state
  if (isError) {
    return (
      <Alert
        variant="destructive"
        className="bg-red-900/20 border-red-800 text-red-300 mb-6"
      >
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error loading attendance data</AlertTitle>
        <AlertDescription>
          {error instanceof Error
            ? error.message
            : "An unexpected error occurred."}
        </AlertDescription>
        <Button
          variant="outline"
          className="mt-4 border-red-700 text-red-300 hover:bg-red-900/30"
          onClick={() => refetch()}
        >
          Try Again
        </Button>
      </Alert>
    );
  }

  // Render empty state
  if (!attendanceData || attendanceData.length === 0) {
    return (
      <Card className="bg-gray-blue border-none p-8 text-center">
        <div className="flex flex-col items-center justify-center py-12">
          <FileX className="h-16 w-16 text-pink/50 mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            No Attendance Records
          </h3>
          <p className="text-white/70 max-w-md mx-auto mb-6">
            You haven't submitted any attendance records yet. Use the "Upload
            New Attendance" button to submit your first record.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-8" aria-live="polite">
        {monthlyData.map((monthGroup, index) => (
          <Card key={index} className="bg-gray-blue border-none">
            <CardHeader>
              <CardTitle className="text-xl text-white">
                {monthGroup.month}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {monthGroup.weeks.map((week) => (
                  <Card
                    key={week.week}
                    className="bg-[#2a2e3b] cursor-pointer transition-all hover:shadow-md border-pink/50 hover:border-pink"
                    onClick={() => openAttendanceDetails(week)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg text-white">
                          Week {week.week}
                        </CardTitle>
                        <Badge
                          variant={
                            week.status === "Approved"
                              ? "default"
                              : week.status === "Pending"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {week.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center text-gray-300 mb-2">
                        <Calendar className="h-4 w-4 mr-2" />
                        <div className="text-sm">
                          {formatDate(week.weekStart!)}{" "}
                          <ChevronRight className="h-3 w-3 inline mx-1" />{" "}
                          {formatDate(week.weekEnd!)}
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-pink">
                        {week.hours} hours
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedAttendance && (
        <AttendanceDetailsPopup
          attendance={selectedAttendance}
          onClose={closeAttendanceDetails}
          onNavigate={navigateAttendance}
        />
      )}
    </>
  );
}

function AttendanceLoadingSkeleton() {
  return (
    <div className="space-y-8">
      {[1, 2].map((month) => (
        <Card key={month} className="bg-gray-blue border-none">
          <CardHeader>
            <Skeleton className="h-7 w-48 bg-[#2a2e3b]" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 3 }, (_, i) => (
                <Card key={i} className="bg-[#2a2e3b] border-pink/20">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <Skeleton className="h-6 w-24 bg-[#3a3e4b]" />
                      <Skeleton className="h-5 w-16 bg-[#3a3e4b] rounded-full" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center mb-2">
                      <Skeleton className="h-4 w-4 mr-2 bg-[#3a3e4b] rounded-full" />
                      <Skeleton className="h-4 w-32 bg-[#3a3e4b]" />
                    </div>
                    <Skeleton className="h-8 w-20 bg-[#3a3e4b]" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      <div className="fixed bottom-4 right-4 flex items-center bg-[#2a2e3b] px-4 py-2 rounded-md shadow-lg border border-pink/30">
        <Loader2 className="h-4 w-4 mr-2 animate-spin text-pink" />
        <span className="text-sm text-white">Loading attendance data...</span>
      </div>
    </div>
  );
}
