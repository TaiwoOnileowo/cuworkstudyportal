"use client";

import type React from "react";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useGetHomeAnalytics } from "@/lib/reactQueryHooks";
import {
  Clock,
  DollarSign,
  AlertCircle,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { type HomeAnalytics } from "@/types";

interface AnalyticsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  description?: string;
  isLoading?: boolean;
}

export function AnalyticsCard({
  title,
  value,
  icon,
  description,
  isLoading = false,
}: AnalyticsCardProps) {
  if (isLoading) {
    return (
      <Card className="bg-gray-blue border-none">
        <CardHeader className="pb-2">
          <Skeleton className="h-5 w-40 bg-[#3a3e4b]" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <Skeleton className="h-5 w-5 mr-2 rounded-full bg-[#3a3e4b]" />
            <Skeleton className="h-8 w-24 bg-[#3a3e4b]" />
          </div>
          {description && <Skeleton className="h-4 w-full mt-2 bg-[#3a3e4b]" />}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-blue border-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-gray-300">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center">
          {icon}
          <span className="text-2xl font-bold text-white">{value}</span>
        </div>
        {description && (
          <p className="text-xs text-gray-400 mt-2">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

const HomeAnalytics = ({ studentId }: { studentId: string }) => {
  const { data, isLoading, isError, error, refetch } =
    useGetHomeAnalytics(studentId);
  const [isRefetching, setIsRefetching] = useState(false);

  // Handle manual refresh
  const handleRefresh = async () => {
    setIsRefetching(true);
    await refetch();
    setIsRefetching(false);
  };

  // Format data for display
  const formatAnalyticsData = (data?: HomeAnalytics) => {
    return {
      totalHours: data?.totalHours?.toString() || "0",
      totalEarnings: data?.totalEarnings ? `₦${data.totalEarnings}` : "₦0",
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
          <AlertTitle>Error loading analytics data</AlertTitle>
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
        <h2 className="text-xl font-semibold text-white">Analytics Overview</h2>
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
            <span className="sr-only">Refresh analytics</span>
          </Button>
        )}
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        aria-live="polite"
      >
        <AnalyticsCard
          title="Total Approved Hours"
          value={formattedData.totalHours}
          icon={<Clock className="h-5 w-5 text-yellow-500 mr-2" />}
          description="Total hours approved by administrators"
          isLoading={isLoading}
        />

        <AnalyticsCard
          title="Revenue Earned"
          value={formattedData.totalEarnings}
          icon={<DollarSign className="h-5 w-5 text-pink mr-2" />}
          description="Total earnings based on approved hours"
          isLoading={isLoading}
        />
      </div>

      {isLoading && (
        <div className="fixed bottom-4 right-4 flex items-center bg-[#2a2e3b] px-4 py-2 rounded-md shadow-lg border border-pink/30">
          <Loader2 className="h-4 w-4 mr-2 animate-spin text-pink" />
          <span className="text-sm text-white">Loading analytics data...</span>
        </div>
      )}
    </div>
  );
};

export default HomeAnalytics;
