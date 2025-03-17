import type React from "react";
import { Label } from "@/components/ui/label";

interface ProfileFieldProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export function ProfileField({ icon, label, value }: ProfileFieldProps) {
  return (
    <div className="flex items-center space-x-2">
      <div className="text-pink">{icon}</div>
      <Label className="min-w-[150px] text-white">{label}</Label>
      <span className="flex-1 text-white/80">{value}</span>
    </div>
  );
}
