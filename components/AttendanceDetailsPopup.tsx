"use client";

import { format, parse } from "date-fns";
import { Calendar, Clock, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Attendance } from "@/types";

interface AttendanceDetailsPopupProps {
  attendance: Attendance;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

export default function AttendanceDetailsPopup({
  attendance,
  onClose,
  onNavigate,
}: AttendanceDetailsPopupProps) {
  // Format date for display
  const formatDate = (dateString: string) => {
    try {
      const date = parse(dateString, "dd/MM/yyyy", new Date());
      return format(date, "MMMM d, yyyy");
    } catch (error) {
      return dateString;
    }
  };

  // Get image URL from attendance record
  const getImageUrl = () => {
    if (typeof attendance.image === "string") {
      return attendance.image;
    }
    return attendance.image[0].url;
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#20232e] rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">
            Week {attendance.week} Attendance
          </h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("prev")}
              aria-label="Previous attendance record"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onNavigate("next")}
              aria-label="Next attendance record"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="p-6 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-gray-400 mb-1 text-sm">Status</h3>
                <Badge
                  variant={
                    attendance.status === "Approved"
                      ? "default"
                      : attendance.status === "Pending"
                      ? "secondary"
                      : "destructive"
                  }
                  className="text-sm"
                >
                  {attendance.status}
                </Badge>
              </div>
              <div>
                <h3 className="text-gray-400 mb-1 text-sm">Date Range</h3>
                <div className="flex items-center text-white">
                  <Calendar className="h-4 w-4 mr-2 text-pink" />
                  <span>
                    {formatDate(attendance.weekStart!)} -{" "}
                    {formatDate(attendance.weekEnd!)}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-gray-400 mb-1 text-sm">Hours Worked</h3>
                <div className="flex items-center text-white">
                  <Clock className="h-4 w-4 mr-2 text-pink" />
                  <span className="text-2xl font-bold">
                    {attendance.hours} hours
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-gray-400 mb-2 text-sm">Attendance Image</h3>
              <div className="rounded-lg overflow-hidden border border-gray-700">
                <img
                  src={getImageUrl()}
                  alt={`Week ${attendance.week} attendance record`}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
