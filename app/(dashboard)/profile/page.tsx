import { auth } from "@/auth";
import ProfilePage from "@/components/profile/ProfilePage";
import { redirect } from "next/navigation";

const Page = async () => {
  const session = await auth();
  if (!session) {
    redirect("sign-in");
  }
  const userId = session?.user?.id;
  return <ProfilePage userId={userId} />;
};
export default Page;
