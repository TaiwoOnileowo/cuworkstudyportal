import SignInForm from "@/components/sign-in-form";
import Image from "next/image";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="flex flex-col md:flex-row min-h-screen">
      <div
        style={{
          backgroundImage: "url('/signinimg1.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="flex relative items-center flex-col justify-center px-6 md:px-10 w-full md:w-1/2 py-10 md:py-0"
      >
        <Image
          src={"/logo.png"}
          width={60}
          height={60}
          alt="Covenant University"
          className="absolute top-4 left-4 max-md:hidden"
        />

        <div className="absolute inset-0 bg-pink/20"></div>

        <div className="z-50">
          <p className="uppercase text-center auth-helper-text hidden md:block">
            CU WORK STUDY
          </p>
          <h1 className="auth-text max-w-2xl mt-2 uppercase text-center text-2xl md:text-4xl lg:text-5xl tracking-wide md:tracking-wider">
            LET'S MAKE THIS MONEY
          </h1>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex items-center max-md:flex-col md:justify-center gap-4 py-10 md:py-0">
        <Image
          src={"/logo.png"}
          width={60}
          height={60}
          alt="Covenant University"
          className="md:hidden"
        />
        <Suspense fallback={<div>Loading...</div>}>
          <SignInForm />
        </Suspense>
      </div>
    </main>
  );
}
