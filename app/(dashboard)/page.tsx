import { auth } from "@/auth";
import { AccountBanner } from "@/components/AccountBanner";
import DailyQuote from "@/components/DailyQuote";
import HomeAnalytics from "@/components/HomeAnalytics";
import { AttendanceModal } from "@/components/Modal/attendance-modal";
import { WeeklyStreak } from "@/components/weekly-streak";
import { returnHasAccountNumber } from "@/lib/actions/user.action";
import { redirect } from "next/navigation";

const Page = async () => {
  const session = await auth();
  if (!session) redirect("/sign-in");
  console.log(session, "session");
  const hasAccountNumber = await returnHasAccountNumber(session?.user?.id!);
  return (
    <div className="min-h-screen text-white p-4 md:p-6 space-y-8">
      {/* Welcome Header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Welcome {session?.user?.name}
        </h1>
      </header>
      <AccountBanner hasAccountNumber={hasAccountNumber} />

      {/* Quote of the Day */}
      <DailyQuote />
      <HomeAnalytics studentId={session.user.id!} />
      <WeeklyStreak studentId={session.user.id!} />
      <div className="w-full flex items-center my-4 justify-center">
        {/* Attendance Upload Modal */}
        <AttendanceModal
          recordId={session.user?.recordId!}
          studentId={session.user.id!}
        />
      </div>
    </div>
  );
};
export default Page;
