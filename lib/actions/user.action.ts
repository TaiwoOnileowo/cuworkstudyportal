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
    await changePassword(email, password);
    const response = await signInUser({ email, password });
    return response;
  } catch (error) {
    console.error("SignUp error:", error);
    throw error;
  }
};
async function changePassword(
  email: string,
  newPassword: string
): Promise<void> {
  const hashedPassword = await hashPassword(newPassword);
  return new Promise((resolve, reject) => {
    // Step 1: Find the record by email
    base("Monthly records")
      .select({
        filterByFormula: `{Email} = "${email}"`,
        maxRecords: 1,
      })
      .firstPage(async (err, records) => {
        if (err) {
          console.error("Airtable Fetch Error:", err);
          reject(err);
          return;
        }
        console.log(records, "records");
        if (!records || records.length === 0) {
          reject(new Error("User not found"));
          return;
        }
        const record = records[0];

        const recordId = record.id;

        // Step 2: Update the password field
        base("Monthly records").update(
          [
            {
              id: recordId,
              fields: {
                Password: hashedPassword,
              },
            },
          ],
          (updateErr) => {
            if (updateErr) {
              console.error("Airtable Update Error:", updateErr);
              reject(updateErr);
              return;
            }
            resolve();
          }
        );
      });
  });
}
