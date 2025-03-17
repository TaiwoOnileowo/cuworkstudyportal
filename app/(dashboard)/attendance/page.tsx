import { auth } from "@/auth";
import AttendanceAnalytics from "@/components/AttendanceAnalytics";
import AttendanceData from "@/components/AttendanceData";
import { AttendanceModal } from "@/components/Modal/attendance-modal";
import { redirect } from "next/navigation";

const Page = async () => {
  const session = await auth();
  if (!session) redirect("/sign-in");
  return (
    <div className="min-h-screen text-white p-4 md:p-8 space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold ">Attendance Records</h1>

      <div>
        <AttendanceModal
          recordId={session.user?.recordId!}
          studentId={session.user?.id!}
        />
      </div>
      <AttendanceAnalytics studentId={session.user?.id!} />
      <AttendanceData studentId={session.user?.id!} />
    </div>
  );
};
export default Page;
