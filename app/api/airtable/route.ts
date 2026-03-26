import { comparePassword } from "@/utils/password";
import Airtable from "airtable";
import { NextResponse } from "next/server";

// Initialize Airtable (in Node.js environment)
const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY || "",
});

const base = airtable.base(process.env.AIRTABLE_BASE_ID || "");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, data } = body;
    switch (action) {
      case "getUserFromDb":
        const { email, password } = data;
        const user = await getUserFromDb(email, password);
        return NextResponse.json({ user });

      case "fetchProfileData":
        const { studentId } = data;
        const profileData = await fetchProfileData(studentId);
        return NextResponse.json({ profileData });
      case "fetchAttendanceData":
        const { recordId } = data;
        const attendanceData = await fetchAttendanceData(recordId);
        return NextResponse.json({ attendanceData });

      case "changeProfileDetail":
        const { applicationId, newDetail, type } = data;
        console.log("changeProfileDetail", applicationId, newDetail, type);
        await changeProfileDetail(applicationId, newDetail, type);
        return NextResponse.json({ success: true });

      case "returnHasAccountNumber":
        const { id } = data;
        const hasAccountNumber = await returnHasAccountNumber(id);
        return NextResponse.json({ hasAccountNumber });

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    console.error("Airtable API error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

// Implementations of your functions
async function getUserFromDb(email: string, password: string) {
  return new Promise((resolve, reject) => {
    base("Monthly records")
      .select({
        filterByFormula: `AND({Email} = "${email}", {Password} != "")`,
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
        const hashedPassword = record.get("Password") as string;
        if (!hashedPassword) {
          resolve(null);
          return;
        }
        const isMatch = await comparePassword(password, hashedPassword);
        if (!isMatch) {
          resolve(null);
          return;
        }
        const user = {
          id: record.get("ID") as string,
          recordId: record.id,
          email: record.get("Email") as string,
          name: record.get("Student Name") as string,
        };
        resolve(user);
      });
  });
}

async function fetchAttendanceData(recordId: string): Promise<any> {
  return new Promise((resolve, reject) => {
    base("Attendance").find(recordId, (err, record) => {
      if (err) {
        reject(err);
        return;
      }
      if (!record) {
        resolve(null);
        return;
      }
      resolve(record.fields);
    });
  });
}
// Implement the other functions similarly
async function fetchProfileData(studentId: string) {
  return new Promise((resolve, reject) => {
    base("Monthly records")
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
        const studentData = {
          id: record.get("ID") as string,
          matricNumber: record.get("Matric Number") as string,
          fullName: record.get("Student Name") as string,
          accountNumber: record.get("Account Number") as string,
          accountName: record.get("Account Name") as string,
          bankName: record.get("Bank Name") as string,
          placementOffice: record.get("Placement Office") as string,
          applicationId: Array.isArray(record.get("Application"))
            ? (record.get("Application") as string[])[0]
            : "",
        };
        resolve(studentData);
      });
  });
}

async function changeProfileDetail(
  applicationId: string,
  newDetail: string,
  type: "accountNumber" | "accountName",
) {
  return new Promise<void>((resolve, reject) => {
    if (!applicationId) {
      reject(new Error("Invalid Application ID"));
      return;
    }
    if (type === "accountNumber") {
      base("Applications").update(
        [
          {
            id: applicationId,
            fields: {
              "Account Number": newDetail,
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
        },
      );
    } else {
      base("Applications").update(
        [
          {
            id: applicationId,
            fields: {
              "Account Name": newDetail,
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
        },
      );
    }
  });
}

async function returnHasAccountNumber(id: string) {
  return new Promise<boolean>((resolve, reject) => {
    base("Monthly records")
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
}
