"use client";

import { signUpUser } from "@/lib/actions/user.action";
import { signUpSchema } from "@/lib/validations/signin";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as z from "zod";

type FormValues = z.infer<typeof signUpSchema>;

export default function SignUpForm({
  email,
  recordId,
}: {
  email: string;
  recordId: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: email,
      password: "",
      confirmPassword: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = async (data: FormValues) => {
    try {
      await signUpUser({
        email: data.email,
        password: data.password,
        recordId: recordId,
      });

      toast.success("Sign up successful", {
        autoClose: 1500,
      });

      reset();
      router.push("/");
    } catch (error: any) {
      console.error(error.message);
      toast.error(error.message || "Authentication failed");
    }
  };

  return (
    <div className="w-full max-w-md px-4 sm:px-8 text-black">
      <h1 className="text-2xl sm:text-3xl max-md:text-center font-bold text-white mb-2">
        The work study journey!
      </h1>
      <p className="text-gray-400 mb-6 sm:mb-8 max-md:text-center">
        Create a password to begin.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 sm:space-y-6"
        noValidate
      >
        <div className="space-y-1 sm:space-y-2">
          <label htmlFor="email" className="block text-white">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder="Your email..."
            disabled={!!email}
            className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border ${
              errors.email ? "border-red-500" : "border-gray-700"
            } focus:outline-none focus:ring-2 focus:ring-pink bg-gray-800 text-white`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-1 sm:space-y-2">
          <label htmlFor="password" className="block text-white">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="Your password..."
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border ${
                errors.password ? "border-red-500" : "border-gray-700"
              } focus:outline-none focus:ring-2 focus:ring-pink pr-10 bg-gray-800 text-white`}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="space-y-1 sm:space-y-2">
          <label htmlFor="confirmPassword" className="block text-white">
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              {...register("confirmPassword")}
              placeholder="Confirm your password..."
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md border ${
                errors.confirmPassword ? "border-red-500" : "border-gray-700"
              } focus:outline-none focus:ring-2 focus:ring-pink pr-10 bg-gray-800 text-white`}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 sm:py-3 px-4 bg-pink hover:bg-pink/95 text-white font-medium rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin mr-2" />
              SIGNING UP...
            </>
          ) : (
            "SIGN UP"
          )}
        </button>
      </form>
      <p className="mt-8 text-sm text-gray-400 text-center">
        Already have an account?{" "}
        <Link href={"/sign-in"} className="text-pink hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
