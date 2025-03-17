"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAttendanceStreak } from "@/lib/reactQueryHooks";
import { AttendanceStreak } from "@/types";
import { format, parse } from "date-fns";
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Clock,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { useState } from "react";

export function WeeklyStreak({ studentId }: { studentId: string }) {
  const {
    data: weeklyData,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetAttendanceStreak(studentId);
  const [isRefetching, setIsRefetching] = useState(false);
  console.log(weeklyData);
  // Format date for display
  const formatDateRange = (startDate: string, endDate: string) => {
    try {
      const start = parse(startDate, "dd/MM/yyyy", new Date());
      const end = parse(endDate, "dd/MM/yyyy", new Date());
      return `${format(start, "MMM d")} - ${format(end, "MMM d")}`;
    } catch (error) {
      return `${startDate} - ${endDate}`;
    }
  };

  // Get status icon based on status
  const getStatusIcon = (status: string, completed: boolean) => {
    if (!completed) return <XCircle className="h-8 w-8 text-pink/70" />;

    switch (status) {
      case "Approved":
        return <CheckCircle className="h-8 w-8 text-[rgba(0,187,144,0.9)]" />;
      case "Pending":
        return <Clock className="h-8 w-8 text-yellow-500" />;
      case "Disapproved":
        return <XCircle className="h-8 w-8 text-red-500" />;
      default:
        return <XCircle className="h-8 w-8 text-pink/70" />;
    }
  };

  // Get status text based on status
  const getStatusText = (status: string, completed: boolean) => {
    if (!completed) return "Not Submitted";

    switch (status) {
      case "Approved":
        return "Approved";
      case "Pending":
        return "Pending";
      case "Disapproved":
        return "Disapproved";
      default:
        return "Unknown";
    }
  };

  // Get badge variant based on status
  const getBadgeVariant = (
    status: string,
    completed: boolean
  ): "default" | "secondary" | "destructive" | "outline" => {
    if (!completed) return "destructive";

    switch (status) {
      case "Approved":
        return "default";
      case "Pending":
        return "secondary";
      case "Disapproved":
        return "destructive";
      default:
        return "outline";
    }
  };

  // Handle manual refresh
  const handleRefresh = async () => {
    setIsRefetching(true);
    await refetch();
    setIsRefetching(false);
  };

  // Render loading state
  if (isLoading) {
    return <WeeklyStreakSkeleton />;
  }

  // Render error state
  if (isError) {
    return (
      <Alert
        variant="destructive"
        className="bg-red-900/20 border-red-800 text-red-300 mb-6"
      >
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error loading attendance streak</AlertTitle>
        <AlertDescription>
          {error instanceof Error
            ? error.message
            : "An unexpected error occurred."}
        </AlertDescription>
        <Button
          variant="outline"
          className="mt-4 border-red-700 text-red-300 hover:bg-red-900/30"
          onClick={handleRefresh}
          disabled={isRefetching}
        >
          {isRefetching ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </>
          )}
        </Button>
      </Alert>
    );
  }

  // Render empty state
  if (!weeklyData || weeklyData.length === 0) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-white">
          Weekly Attendance Streak
        </h2>
        <div className="p-8 rounded-lg bg-[#2a2e3b] border border-gray-700 text-center">
          <XCircle className="h-12 w-12 text-pink/50 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">
            No Attendance Data
          </h3>
          <p className="text-white/70 max-w-md mx-auto">
            There is no attendance streak data available yet. Check back after
            submitting your first attendance record.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">
          Weekly Attendance Streak
        </h2>
        <Button
          variant="outline"
          size="sm"
          className="text-white/70 border-gray-700 hover:bg-[#2a2e3b] hover:text-white"
          onClick={handleRefresh}
          disabled={isRefetching}
        >
          {isRefetching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span className="sr-only">Refresh</span>
        </Button>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        aria-live="polite"
      >
        {(weeklyData as AttendanceStreak[]).map((week) => (
          <div
            key={week.week}
            className={`
              p-5 rounded-lg bg-[#2a2e3b] flex flex-col items-center justify-center text-center
              ${
                week.completed
                  ? "border border-pink/50"
                  : "border border-gray-700"
              }
              transition-all hover:shadow-md
            `}
          >
            <div className="flex items-center justify-between w-full mb-3">
              <div className="text-lg font-medium">Week {week.week}</div>
              <Badge variant={getBadgeVariant(week.status, week.completed)}>
                {getStatusText(week.status, week.completed)}
              </Badge>
            </div>

            <div className="flex items-center text-gray-300 mb-4 text-sm">
              <Calendar className="h-4 w-4 mr-2" />
              {formatDateRange(week.weekStart, week.weekEnd)}
            </div>

            {getStatusIcon(week.status, week.completed)}

            <div className="mt-3 text-sm text-white/70">
              {week.completed
                ? `${
                    week.status === "Approved"
                      ? "Attendance verified"
                      : week.status === "Pending"
                      ? "Awaiting verification"
                      : "Attendance rejected"
                  }`
                : "No attendance record"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WeeklyStreakSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-7 w-64 bg-[#2a2e3b]" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className="p-5 rounded-lg bg-[#2a2e3b] border border-gray-700"
          >
            <div className="flex items-center justify-between w-full mb-3">
              <Skeleton className="h-6 w-20 bg-[#3a3e4b]" />
              <Skeleton className="h-5 w-24 bg-[#3a3e4b] rounded-full" />
            </div>

            <div className="flex items-center mb-4">
              <Skeleton className="h-4 w-4 mr-2 bg-[#3a3e4b] rounded-full" />
              <Skeleton className="h-4 w-32 bg-[#3a3e4b]" />
            </div>

            <div className="flex justify-center">
              <Skeleton className="h-8 w-8 bg-[#3a3e4b] rounded-full" />
            </div>

            <Skeleton className="h-4 w-36 bg-[#3a3e4b] mx-auto mt-3" />
          </div>
        ))}
      </div>

      <div className="fixed bottom-4 right-4 flex items-center bg-[#2a2e3b] px-4 py-2 rounded-md shadow-lg border border-pink/30">
        <Loader2 className="h-4 w-4 mr-2 animate-spin text-pink" />
        <span className="text-sm text-white">Loading attendance streak...</span>
      </div>
    </div>
  );
}
