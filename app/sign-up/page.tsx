import SignUpForm from "@/components/sign-up-form";

const Page = async ({ searchParams }: { searchParams: any }) => {
  const { email, recordId } = await searchParams;
  return (
    <main className="flex flex-col-reverse md:flex-row min-h-screen">
      <div className="w-full md:w-1/2 flex flex-1 md:items-center justify-center py-10 md:py-0">
        <SignUpForm email={email} recordId={recordId} />
      </div>
      <div
        style={{
          backgroundImage: "url('/signinimage.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="flex items-center flex-col justify-center px-6 md:px-10 w-full md:w-1/2 py-10 md:py-0"
      >
        <p className="uppercase auth-helper-text hidden md:block">
          CU WORK STUDY
        </p>
        <h1 className="auth-text max-w-2xl mt-2 uppercase text-center text-2xl md:text-4xl lg:text-5xl tracking-wide md:tracking-wider">
          WORK WORTH DOING WELL
        </h1>
      </div>
    </main>
  );
};
export default Page;
