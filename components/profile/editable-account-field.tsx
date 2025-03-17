"use client";

import { useState } from "react";
import { CreditCard, Edit2, Check, X, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { changeAccountNumber } from "@/lib/actions/user.action";
import { queryClient } from "@/lib/http";

interface EditableAccountFieldProps {
  applicationId: string;
  studentId: string;
  accountNumber: string;
}

export function EditableAccountField({
  applicationId,
  studentId,
  accountNumber: initialAccountNumber,
}: EditableAccountFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [accountNumber, setAccountNumber] = useState(initialAccountNumber);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    if (!accountNumber.trim()) {
      setError("Account number cannot be empty");
      return;
    }

    if (!/^\d+$/.test(accountNumber)) {
      setError("Account number must contain only digits");
      return;
    }

    setError(null);
    setIsUpdating(true);

    try {
      await changeAccountNumber(applicationId, accountNumber);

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
      setError("Failed to update account number. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setAccountNumber(initialAccountNumber);
    setError(null);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <CreditCard className="h-5 w-5 text-pink" />
        <Label htmlFor="accountNumber" className="min-w-[150px] text-white">
          Account Number
        </Label>
        {isEditing ? (
          <div className="flex-1 flex items-center space-x-2">
            <Input
              id="accountNumber"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              className="bg-[#2a2e3b] border-pink text-white"
              disabled={isUpdating}
            />
            <div className="flex space-x-1">
              <Button
                onClick={handleSave}
                size="icon"
                variant="outline"
                className="bg-green text-white hover:text-white hover:bg-green-700"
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
          <div className="flex-1 flex items-center justify-between">
            <span className="text-white/80">{initialAccountNumber}</span>
            <Button
              onClick={() => setIsEditing(true)}
              size="icon"
              variant="outline"
              className="text-white"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {error && (
        <Alert variant="destructive" className="mt-2 py-2">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert variant="default" className="mt-2 bg-green-500 text-white py-2">
          <AlertDescription>
            Account number updated successfully!
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
