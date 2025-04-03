"use client";

import type React from "react";

import { useState, useRef } from "react";
import type { FormEvent } from "react";
import {
  Calendar,
  Clock,
  Upload,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  AlertTriangle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createAttendance } from "@/lib/actions/attendance.action";
import { useUploadThing } from "@/lib/uploadthing";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { queryClient } from "@/lib/http";

export function AttendanceModal({
  recordId,
  studentId,
}: {
  recordId: string;
  studentId: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [week, setWeek] = useState("");
  const [hours, setHours] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [hoursError, setHoursError] = useState<string | null>(null);

  const { startUpload } = useUploadThing("imageUploader");
  const hasUnsavedChanges = Boolean(week || hours || file);

  // Reset form state
  const resetForm = () => {
    setWeek("");
    setHours("");
    setFile(null);
    setError(null);
    setSuccess(false);
    setFileError(null);
    setHoursError(null);
    setIsUploading(false);
    setIsSubmitting(false);
  };

  // Handle dialog close with confirmation
  const handleOpenChange = (open: boolean) => {
    // If trying to close and has unsaved changes
    if (!open && hasUnsavedChanges && !success) {
      setShowConfirmDialog(true);
      return;
    }

    // Otherwise proceed with closing
    if (!open) {
      resetForm();
    }
    setIsOpen(open);
  };

  // Confirm dialog actions
  const handleConfirmClose = () => {
    setShowConfirmDialog(false);
    setIsOpen(false);
    resetForm();
  };

  const handleCancelClose = () => {
    setShowConfirmDialog(false);
  };

  // Validate file size
  const validateFile = (file: File): boolean => {
    const maxSize = 2 * 1024 * 1024; // 2MB
    if (file.size > maxSize) {
      setFileError("File size exceeds 2MB limit");
      return false;
    }
    setFileError(null);
    return true;
  };

  // Validate hours
  const validateHours = (value: string): boolean => {
    const hoursNum = Number(value);
    if (isNaN(hoursNum)) {
      setHoursError("Hours must be a valid number");
      return false;
    }
    if (hoursNum <= 0) {
      setHoursError("Hours must be greater than 0");
      return false;
    }
    if (hoursNum > 10) {
      setHoursError("Hours cannot exceed 10 per day");
      return false;
    }
    setHoursError(null);
    return true;
  };

  // Handle hours change
  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHours(value);
    validateHours(value);
  };

  // Handle file change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      } else {
        e.target.value = "";
        setFile(null);
      }
    }
  };

  // Upload file
  const uploadFile = async (file: File) => {
    setIsUploading(true);
    try {
      const res = await startUpload([file]);
      if (!res) throw new Error("Upload failed");
      return res[0].url || res[0].ufsUrl;
    } catch (error) {
      console.error("Upload error:", error);
      throw new Error("Failed to upload file. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!week || !hours || !file) {
      setError("Please fill in all fields and upload an attendance image");
      return;
    }

    // Validate hours before submission
    if (!validateHours(hours)) {
      return;
    }

    try {
      setError(null);
      setIsSubmitting(true);

      // Upload file first
      const uploadUrl = await uploadFile(file);

      // Create attendance record
      await createAttendance(
        {
          week: Number.parseInt(week),
          hours: Number.parseInt(hours),
          status: "Pending",
          image: {
            url: uploadUrl,
            filename: file.name,
          },
        },
        recordId
      );
      queryClient.invalidateQueries({
        queryKey: ["student-attendance", studentId],
      });
      // Show success state
      setSuccess(true);

      // Close dialog after a short delay
      setTimeout(() => {
        setIsOpen(false);
        resetForm();
      }, 1500);
    } catch (error) {
      console.error("Submission error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Remove file
  const removeFile = () => {
    setFile(null);
    setFileError(null);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button
            variant={"default"}
            size={"lg"}
            className="bg-[#4d0b36] hover:bg-[#4d0b36]/90 text-white font-bold text-lg shadow-[0_8px_30px_rgba(77,11,54,0.3)] transition-all hover:shadow-[0_8px_20px_rgba(77,11,54,0.5)] hover:translate-y-[-2px]"
          >
            <Upload className="h-6 w-6 mr-2" /> Upload New Attendance
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-[#20232e] text-white border-none sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white text-2xl">
              Upload Attendance
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Submit your weekly attendance record and hours worked.{" "}
              {/* <span className="text-pink">
                Note: Circle the row containing your name on the attendance
                sheet for easy identification.
              </span> */}
            </DialogDescription>
          </DialogHeader>

          {success ? (
            <div className="flex flex-col items-center justify-center py-8">
              <CheckCircle className="h-16 w-16 text-green mb-4" />
              <h3 className="text-xl font-semibold text-white">
                Attendance Submitted!
              </h3>
              <p className="text-white/70 text-center mt-2">
                Your attendance record has been successfully submitted for
                review.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert
                  variant="destructive"
                  className="bg-red-900/20 border-red-800 text-red-300"
                >
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-pink" />
                    <Label htmlFor="week" className="text-white">
                      Week
                    </Label>
                  </div>
                  <Select
                    value={week}
                    onValueChange={setWeek}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="focus:ring-pink bg-[#1b1d26] text-white">
                      <SelectValue placeholder="Select week" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1b1d26] text-white border-[#2a2d3a]">
                      {Array.from({ length: 20 }, (_, i) => (
                        <SelectItem key={i} value={`${i + 1}`}>
                          Week {i + 1}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 text-pink" />
                    <Label htmlFor="hours" className="text-white">
                      Hours Worked
                    </Label>
                  </div>
                  <Input
                    id="hours"
                    type="number"
                    min="1"
                    max="10"
                    value={hours}
                    onChange={handleHoursChange}
                    className={`bg-[#1b1d26] focus:ring-pink text-white ${
                      hoursError ? "border-red-500" : ""
                    }`}
                    placeholder="Enter hours worked (max 10)"
                    disabled={isSubmitting}
                  />
                  {hoursError && (
                    <p className="text-sm text-red-400 mt-1">{hoursError}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center">
                    <Upload className="mr-2 h-4 w-4 text-pink" />
                    <Label htmlFor="attendance" className="text-white">
                      Attendance Image
                    </Label>
                  </div>

                  {file ? (
                    <div className="flex items-center justify-between p-3 bg-[#1b1d26] rounded-lg">
                      <div className="flex items-center overflow-hidden">
                        <div className="w-10 h-10 bg-pink/20 rounded flex items-center justify-center mr-3">
                          <CheckCircle className="h-5 w-5 text-pink" />
                        </div>
                        <span className="text-sm text-white truncate">
                          {file.name}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={removeFile}
                        disabled={isSubmitting}
                        className="text-white/70 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center w-full">
                      <label
                        htmlFor="attendance-upload"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-[#1b1d26] hover:bg-[#1b1d26]/70 transition-colors"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-3 text-pink" />
                          <p className="mb-2 text-sm text-white/80">
                            <span className="font-semibold">
                              Click to upload
                            </span>{" "}
                            or drag and drop
                          </p>
                          <p className="text-xs text-white/60">
                            PNG or JPG (MAX. 2MB)
                          </p>
                        </div>
                        <Input
                          id="attendance-upload"
                          type="file"
                          className="hidden"
                          accept="image/png, image/jpeg"
                          onChange={handleFileChange}
                          disabled={isSubmitting}
                        />
                      </label>
                    </div>
                  )}

                  {fileError && (
                    <p className="text-sm text-red-400 mt-1">{fileError}</p>
                  )}
                </div>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={isSubmitting}
                    onClick={(e) => {
                      if (hasUnsavedChanges) {
                        e.preventDefault();
                        setShowConfirmDialog(true);
                      }
                    }}
                  >
                    Cancel
                  </Button>
                </DialogClose>
                <Button
                  type="submit"
                  className="bg-green hover:bg-green/90 text-white"
                  disabled={
                    isSubmitting ||
                    isUploading ||
                    !week ||
                    !hours ||
                    !file ||
                    Boolean(hoursError)
                  }
                >
                  {isSubmitting || isUploading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {isUploading
                        ? "Uploading Image..."
                        : "Submitting Attendance..."}
                    </>
                  ) : (
                    "Submit Attendance"
                  )}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent className="bg-[#20232e] text-white border-none">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Unsaved Changes
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/70">
              You have unsaved changes. Are you sure you want to close this
              form? Your changes will be lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4">
            <AlertDialogCancel
              className="bg-transparent border-gray-700 text-white hover:bg-[#2a2e3b] hover:text-white"
              onClick={handleCancelClose}
            >
              Continue Editing
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-700 text-white hover:bg-red-800"
              onClick={handleConfirmClose}
            >
              Discard Changes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
