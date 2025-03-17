import { object, string } from "zod";

export const signInSchema = object({
  email: string({ required_error: "Email is required" })
    .min(3, "Email is required")
    .email("Invalid email"),
  password: string({ required_error: "Password is required" }).min(
    6,
    "Password is required"
  ),
});
