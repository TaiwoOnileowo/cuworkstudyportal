"use client";

import { useForm } from "react-hook-form";
import * as z from "zod";
import { signInUser } from "@/lib/actions/user.action";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { signInSchema } from "@/lib/validations/signin";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

type FormValues = z.infer<typeof signInSchema>;

export default function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      await signInUser({
        email: data.email,
        password: data.password,
      });

      toast.success("Sign in successful", {
        autoClose: 1000,
      });

      reset();
      const redirectUrl = redirect || "/";
      router.push(redirectUrl);
    } catch (error: any) {
      console.error(error.message);
      toast.error("Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md px-4 sm:px-8 text-black">
      <h1 className="text-2xl sm:text-3xl text-center font-bold text-white mb-2">
        Keep up the good work!
      </h1>
      <p className="text-gray-400 mb-6 sm:mb-8 text-center">
        Enter your email and password to sign in
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 sm:space-y-6"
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
            className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md  border ${
              errors.email ? "border-red-500" : "border-gray-700"
            } focus:outline-none focus:ring-2 focus:ring-pink `}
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
              placeholder="Your Password..."
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-md  border ${
                errors.password ? "border-red-500" : "border-gray-700"
              } focus:outline-none focus:ring-2 focus:ring-pink pr-10 `}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-700 hover:text-gray-800"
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

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 sm:py-3 px-4 bg-pink hover:bg-pink/95 text-white font-medium rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin mr-2" />
              SIGNING IN...
            </>
          ) : (
            "SIGN IN"
          )}
        </button>
      </form>
      <p className="mt-8 text-sm text-gray-400 text-center">
        Don't have an account?{" "}
        <Link href={"/sign-up"} className="text-pink hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
