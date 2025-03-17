import SignInForm from "@/components/sign-in-form";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="flex flex-col md:flex-row min-h-screen">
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
      <div className="w-full md:w-1/2 flex items-center justify-center py-10 md:py-0">
        <Suspense fallback={<div>Loading...</div>}>
          <SignInForm />
        </Suspense>
      </div>
    </main>
  );
}
