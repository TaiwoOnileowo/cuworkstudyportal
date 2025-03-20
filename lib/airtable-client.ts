import { User, StudentData } from "@/types";
const baseUrl = process.env.BASE_URL;
// Generic fetch function for API requests
async function fetchFromAirtableAPI(action: string, data: any) {
  const response = await fetch(`${baseUrl}/api/airtable`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action, data }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "API request failed");
  }

  return response.json();
}

// Client-side versions of your functions
export async function getUserFromDb(
  email: string,
  password: string
): Promise<User | null> {
  try {
    const result = await fetchFromAirtableAPI("getUserFromDb", {
      email,
      password,
    });
    return result.user;
  } catch (error) {
    console.error("getUserFromDb error:", error);
    throw error;
  }
}

export async function fetchProfileData(
  studentId: string
): Promise<StudentData> {
  try {
    const result = await fetchFromAirtableAPI("fetchProfileData", {
      studentId,
    });
    return result.profileData;
  } catch (error) {
    console.error("fetchProfileData error:", error);
    throw error;
  }
}

export async function changeProfileDetail(
  applicationId: string,
  newDetail: string,
  type: "accountNumber" | "accountName"
): Promise<void> {
  try {
    await fetchFromAirtableAPI("changeProfileDetail", {
      applicationId,
      newDetail,
      type,
    });
  } catch (error) {
    console.error("changeProfileDetail error:", error);
    throw error;
  }
}

export async function returnHasAccountNumber(id: string): Promise<boolean> {
  try {
    const result = await fetchFromAirtableAPI("returnHasAccountNumber", { id });
    return result.hasAccountNumber;
  } catch (error) {
    console.error("returnHasAccountNumber error:", error);
    throw error;
  }
}
