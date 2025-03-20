"use server";
import { signIn } from "@/auth";
import {
  changeProfileDetail as changeProfileDetailClient,
  fetchProfileData as fetchProfileDataClient,
  getUserFromDb as getUserFromDbClient,
  returnHasAccountNumber as returnHasAccountNumberClient,
} from "../airtable-client";

// Reexport the functions with the same interface
export const fetchProfileData = fetchProfileDataClient;
export const changeProfileDetail = changeProfileDetailClient;
export const returnHasAccountNumber = returnHasAccountNumberClient;
export const getUserFromDb = getUserFromDbClient;

export const signInUser = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    const response = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (response?.error) {
      throw new Error(response.error);
    }
    return response;
  } catch (error: any) {
    console.error("SignIn error:", error);
    throw error;
  }
};
