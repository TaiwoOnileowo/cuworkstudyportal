"use client";

import { EnhancedEditableField } from "@/components/profile/EditableField";
import { ErrorDisplay } from "@/components/profile/error-display";
import { PlacementLetterCard } from "@/components/profile/PlacementLetterCard";
import { ProfileField } from "@/components/profile/profile-field";
import { ProfileSkeleton } from "@/components/profile/profile-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetProfileData } from "@/lib/reactQueryHooks";
import { Building2, CreditCard, School, User, UserCheck } from "lucide-react";

export default function ProfilePage({ userId }: { userId: string }) {
  const {
    data: userData,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetProfileData(userId);

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (isError) {
    return (
      <ErrorDisplay
        message={error?.message || "Error loading student data"}
        onRetry={() => refetch()}
      />
    );
  }

  if (!userData) {
    return (
      <ErrorDisplay message="No student data found" onRetry={() => refetch()} />
    );
  }

  return (
    <div className="text-white p-4 md:p-8">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Your Profile</h1>

      <Card className="bg-gray-blue border-none max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center gap-2">
            <User className="h-6 w-6" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <ProfileField
            icon={<User className="h-5 w-5" />}
            label="Full Name"
            value={userData.fullName}
          />
          <ProfileField
            icon={<School className="h-5 w-5" />}
            label="Matric Number"
            value={userData.matricNumber}
          />
          <ProfileField
            icon={<Building2 className="h-5 w-5" />}
            label="Placement Office"
            value={userData.placementOffice}
          />
          <ProfileField
            icon={<CreditCard className="h-5 w-5" />}
            label="Bank Name"
            value={userData.bankName}
          />

          {/* Account Name Field - Editable */}
          <EnhancedEditableField
            icon={<UserCheck className="h-5 w-5 text-pink" />}
            label="Account Name"
            value={userData.accountName || ""}
            fieldId="accountName"
            applicationId={userData.applicationId}
            studentId={userData.id}
          />

          {/* Account Number Field - Editable */}
          <EnhancedEditableField
            icon={<CreditCard className="h-5 w-5 text-pink" />}
            label="Account Number"
            value={userData.accountNumber}
            fieldId="accountNumber"
            applicationId={userData.applicationId}
            studentId={userData.id}
            validation={{
              pattern: /^\d+$/,
              message: "Account number must contain only digits",
            }}
          />
        </CardContent>
      </Card>

      {/* Placement Letter Card with Printeaze */}
      {/* <PlacementLetterCard
        studentName={userData.fullName}
        matricNumber={userData.matricNumber}
        placementOffice={userData.placementOffice}
      /> */}
    </div>
  );
}
