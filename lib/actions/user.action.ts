"use server";
import { signIn } from "@/auth";
import {
  changeProfileDetail as changeProfileDetailClient,
  fetchProfileData as fetchProfileDataClient,
  getUserFromDb as getUserFromDbClient,
  returnHasAccountNumber as returnHasAccountNumberClient,
} from "../airtable-client";
import { base } from "../airtable";
import { hashPassword } from "@/utils/password";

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

export const signUpUser = async ({
  email,
  recordId,
  password,
}: {
  email: string;
  password: string;
  recordId: string;
}) => {
  try {
    await changePassword(email, password, recordId);
    const response = await signInUser({ email, password });
    return response;
  } catch (error) {
    console.error("SignUp error:", error);
    throw error;
  }
};
async function changePassword(
  email: string,
  password: string,
  recordId: string
) {
  const hashedPassword = await hashPassword(password);
  return new Promise<void>((resolve, reject) => {
    base("Students").update(
      [
        {
          id: recordId,
          fields: {
            Password: hashedPassword,
          },
        },
      ],
      (err) => {
        if (err) {
          console.error("Airtable Update Error:", err);
          reject(err);
          return;
        }

        resolve();
      }
    );
  });
}
