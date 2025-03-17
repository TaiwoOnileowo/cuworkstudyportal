"use server";

import { signIn } from "@/auth";
import { StudentData, User } from "@/types";
import { base } from "../airtable";

export const fetchProfileData = async (
  studentId: string
): Promise<StudentData> => {
  return new Promise((resolve, reject) => {
    base("Students")
      .select({
        filterByFormula: `{ID} = "${studentId}"`,
        maxRecords: 1,
      })
      .firstPage((err, records) => {
        if (err) {
          reject(err);
          return;
        }

        if (!records || records.length === 0) {
          reject(new Error("Student not found"));
          return;
        }

        const record = records[0];
        const studentData: StudentData = {
          id: record.get("ID") as string,
          matricNumber: record.get("Matric Number") as string,
          fullName: record.get("Student Name") as string,
          accountNumber: record.get("Account Number") as string,
          bankName: record.get("Bank Name") as string,
          placementOffice: record.get("Placement Office") as string,
          applicationId: Array.isArray(record.get("Application"))
            ? (record.get("Application") as string[])[0]
            : "",
        };

        resolve(studentData);
      });
  });
};

export const changeAccountNumber = async (
  applicationId: string,
  accountNumber: string
) => {
  return new Promise<void>((resolve, reject) => {
    if (!applicationId) {
      reject(new Error("Invalid Application ID"));
      return;
    }

    base("Applications").update(
      [
        {
          id: applicationId,
          fields: {
            "Account Number": accountNumber,
          },
        },
      ],
      (err, records) => {
        if (err) {
          console.error("Airtable Update Error:", err);
          reject(err);
          return;
        }

        resolve();
      }
    );
  });
};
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

export const getUserFromDb = async (email: string, password: string) => {
  return new Promise<User | null>((resolve, reject) => {
    base("Students")
      .select({
        filterByFormula: `AND({Email} = "${email}")`,
        maxRecords: 1,
      })
      .firstPage(async (err, records) => {
        if (err) {
          reject(err);
          return;
        }

        if (!records || records.length === 0) {
          resolve(null);
          return;
        }

        const record = records[0];
        //TODO
        // const isMatch = await comparePassword(
        //   password,
        //   record.get("Password") as string
        // );
        const isMatch = record.get("Password") === password;
        if (!isMatch) {
          resolve(null);
          return;
        }
        const user: User = {
          id: record.get("ID") as string,
          recordId: record.id,
          email: record.get("Email") as string,
          name: record.get("Student Name") as string,
        };

        resolve(user);
      });
  });
};
export const returnHasAccountNumber = async (id: string) => {
  return new Promise<boolean>((resolve, reject) => {
    base("Students")
      .select({
        filterByFormula: `{ID} = "${id}"`,
        maxRecords: 1,
      })
      .firstPage((err, records) => {
        if (err) {
          reject(err);
          return;
        }

        if (!records || records.length === 0) {
          resolve(false);
          return;
        }

        const record = records[0];
        const accountNumber = record.get("Account Number") as string;
        resolve(!!accountNumber);
      });
  });
};
