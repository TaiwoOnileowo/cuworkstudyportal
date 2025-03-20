import SignUpForm from "@/components/sign-up-form";
import Image from "next/image";
const Page = async ({ searchParams }: { searchParams: any }) => {
  const { email, recordId } = await searchParams;
  return (
    <main className="flex flex-col-reverse md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 relative flex max-md:flex-col md:justify-center flex-1 items-center gap-4 py-10 md:py-0">
        <Image
          src={"/logo.png"}
          width={60}
          height={60}
          alt="Covenant University"
          className="absolute top-4 left-4 max-md:hidden"
        />
        <Image
          src={"/logo.png"}
          width={60}
          height={60}
          alt="Covenant University"
          className="md:hidden"
        />
        <SignUpForm email={email} recordId={recordId} />
      </div>
      <div
        style={{
          backgroundImage: "url('/signinimage1.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="flex items-center relative flex-col justify-center px-6 md:px-10 w-full md:w-1/2 py-10 md:py-0"
      >
        <div className="absolute inset-0 bg-pink/20"></div>
        <div className="z-50">
          <p className="uppercase auth-helper-text text-center hidden md:block">
            CU WORK STUDY
          </p>
          <h1 className="auth-text max-w-2xl mt-2 uppercase text-center text-2xl md:text-4xl lg:text-5xl tracking-wide md:tracking-wider">
            WORK WORTH DOING WELL
          </h1>
        </div>
      </div>
    </main>
  );
};
export default Page;
