"use client";

import { useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  TrendingUp,
  AlertCircle,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { useGetAttendanceAnalytics } from "@/lib/reactQueryHooks";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AnalyticsCard } from "./HomeAnalytics";
import { type AttendanceAnalytics } from "@/types";

const AttendanceAnalytics = ({ studentId }: { studentId: string }) => {
  const { data, isLoading, isError, error, refetch } =
    useGetAttendanceAnalytics(studentId);
  const [isRefetching, setIsRefetching] = useState(false);

  // Handle manual refresh
  const handleRefresh = async () => {
    setIsRefetching(true);
    await refetch();
    setIsRefetching(false);
  };

  // Format data for display
  const formatAnalyticsData = (data?: AttendanceAnalytics) => {
    return {
      currentStreak:
        data?.currentStreak !== undefined
          ? `${data.currentStreak} weeks`
          : "0 weeks",
      approvedSubmissions:
        data?.approvedSubmissions !== undefined
          ? `${data.approvedSubmissions}`
          : "0",
      pendingSubmissions:
        data?.pendingSubmissions !== undefined
          ? `${data.pendingSubmissions}`
          : "0",
      nextSubmissionDate:
        data?.nextSubmissionDate !== undefined
          ? data.nextSubmissionDate
          : "No upcoming submission",
    };
  };

  // Get formatted data
  const formattedData = formatAnalyticsData(data);

  // Render error state
  if (isError) {
    return (
      <div className="mt-12">
        <Alert
          variant="destructive"
          className="bg-red-900/20 border-red-800 text-red-300 mb-6"
        >
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error loading attendance analytics</AlertTitle>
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
      </div>
    );
  }

  return (
    <div className="mt-12">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">
          Attendance Analytics
        </h2>
        {!isLoading && (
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
            <span className="sr-only">Refresh attendance analytics</span>
          </Button>
        )}
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        aria-live="polite"
      >
        <AnalyticsCard
          title="Current Streak"
          value={formattedData.currentStreak}
          icon={<TrendingUp className="h-5 w-5 text-pink mr-2" />}
          description="Consecutive weeks with approved attendance"
          isLoading={isLoading}
        />

        <AnalyticsCard
          title="Approved Submissions"
          value={formattedData.approvedSubmissions}
          icon={
            <CheckCircle2 className="h-5 w-5 text-[rgba(0,187,144,0.9)] mr-2" />
          }
          description="Total number of approved attendance records"
          isLoading={isLoading}
        />

        <AnalyticsCard
          title="Pending Submissions"
          value={formattedData.pendingSubmissions}
          icon={<Clock className="h-5 w-5 text-yellow-500 mr-2" />}
          description="Attendance records awaiting approval"
          isLoading={isLoading}
        />

        <AnalyticsCard
          title="Next Submission"
          value={formattedData.nextSubmissionDate}
          icon={<CalendarDays className="h-5 w-5 text-pink mr-2" />}
          description="Date when your next attendance is due"
          isLoading={isLoading}
        />
      </div>

      {isLoading && (
        <div className="fixed bottom-4 right-4 flex items-center bg-[#2a2e3b] px-4 py-2 rounded-md shadow-lg border border-pink/30">
          <Loader2 className="h-4 w-4 mr-2 animate-spin text-pink" />
          <span className="text-sm text-white">
            Loading attendance analytics...
          </span>
        </div>
      )}
    </div>
  );
};

export default AttendanceAnalytics;
