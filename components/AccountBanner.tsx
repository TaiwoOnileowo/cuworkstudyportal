import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AccountBannerProps {
  hasAccountNumber: boolean;
}

export function AccountBanner({ hasAccountNumber }: AccountBannerProps) {
  if (hasAccountNumber) return null;

  return (
    <div className="bg-yellow-500 text-gray-900 p-4 rounded-lg mb-8">
      <div className="flex items-center space-x-3">
        <AlertTriangle className="h-6 w-6" />
        <p className="flex-1 text-sm md:text-base">
          <strong>Important:</strong> You won't get paid until you input your
          account number. Please get a CMFB account as soon as possible and
          update your profile. The deadline is approaching!
        </p>
        <Link href="/profile">
          <Button variant="secondary" size="sm" className="whitespace-nowrap">
            Update Profile
          </Button>
        </Link>
      </div>
    </div>
  );
}
