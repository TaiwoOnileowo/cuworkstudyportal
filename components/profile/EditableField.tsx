"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { changeProfileDetail } from "@/lib/actions/user.action";
import { queryClient } from "@/lib/http";
import { Check, Loader2, X } from "lucide-react";
import React, { useState, type ReactNode } from "react";

interface EnhancedEditableFieldProps {
  icon: ReactNode;
  label: string;
  value: string;
  fieldId: "accountNumber" | "accountName";
  applicationId: string;
  studentId: string;
  validation?: {
    pattern?: RegExp;
    message?: string;
  };
}

export function EnhancedEditableField({
  icon,
  label,
  value: initialValue,
  fieldId,
  applicationId,
  studentId,
  validation,
}: EnhancedEditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    if (!value.trim()) {
      setError(`${label} cannot be empty`);
      return;
    }

    if (validation?.pattern && !validation.pattern.test(value)) {
      setError(validation.message || `Invalid ${label.toLowerCase()}`);
      return;
    }

    setError(null);
    setIsUpdating(true);

    try {
      await changeProfileDetail(applicationId, value, fieldId);

      // Invalidate the query on the client side
      queryClient.invalidateQueries({
        queryKey: ["student-profile", studentId],
      });

      setIsEditing(false);
      setSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Save failed:", error);
      setError(`Failed to update ${label.toLowerCase()}. Please try again.`);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setValue(initialValue);
    setError(null);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <div className="mt-1 bg-gray-700/50 p-2 rounded-md">{icon}</div>
        <div className="flex-1">
          <Label htmlFor={fieldId} className="text-sm text-gray-400">
            {label}
          </Label>

          {isEditing ? (
            <div className="flex items-center gap-2 mt-1">
              <Input
                id={fieldId}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="flex-1 bg-[#2a2e3b] border-gray-600 text-white focus:border-pink"
                disabled={isUpdating}
              />
              <div className="flex space-x-1">
                <Button
                  onClick={handleSave}
                  size="icon"
                  variant="outline"
                  className="bg-green-600 text-white hover:text-white hover:bg-green-700"
                  disabled={isUpdating}
                >
                  {isUpdating ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  onClick={handleCancel}
                  size="icon"
                  variant="outline"
                  className="bg-red-500 text-white hover:text-white hover:bg-red-700"
                  disabled={isUpdating}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between mt-1">
              <p className="font-medium text-white">
                {initialValue || "Not set"}
              </p>
              <Button
                onClick={() => setIsEditing(true)}
                size="sm"
                variant="outline"
                className="h-8 w-8 p-0 text-white"
              >
                {React.isValidElement(icon) && icon.type === "svg" ? (
                  icon
                ) : (
                  <span className="text-xs px-2">Edit</span>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>

      {error && (
        <Alert variant="destructive" className="mt-2 py-2">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert variant="default" className="mt-2 bg-green-600 text-white py-2">
          <AlertDescription>{label} updated successfully!</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
