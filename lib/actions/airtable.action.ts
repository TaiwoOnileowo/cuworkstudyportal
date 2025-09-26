"use server";

import { base } from "@/lib/airtable";
import { PlacementLetter, StudentPlacementData } from "@/types";

export async function getShortlistedStudents(): Promise<
  StudentPlacementData[]
> {
  const table = base("Applications");
  const students: StudentPlacementData[] = [];

  try {
    const records = await table
      .select({
        filterByFormula: `{Should Shortlist?} = "Yes"`,
        fields: ["Full Name", "Program", "Matric Number", "Level", "Placement"],
      })
      .all();

    for (const record of records) {
      const fields = record.fields as any;

      if (fields["Matric Number"]) {
        students.push({
          recordId: record.id,
          matricNumber: fields["Matric Number"] as string,
          fullName: (fields["Full Name"] as string) || "",
          program: (fields["Program"] as string) || "",
          level: (fields["Level"] as string) || "",
          placement: (fields["Placement"] as string) || "",
        });
      }
    }

    console.log(`Found ${students.length} shortlisted students`);
    return students;
  } catch (error) {
    console.error("Error fetching shortlisted students:", error);
    throw new Error("Failed to fetch student data from Airtable");
  }
}

export async function updateApplicationStatus() {
  const table = base("Applications");
  const students = await getShortlistedStudents();
  for await (const student of students) {
    try {
      await table.update(student.recordId, {
        "Application Status": "Approved",
      });
      console.log(`Updated status for ${student.fullName}`);
    } catch (error) {
      console.error(`Error updating status for ${student.fullName}:`, error);
    }
  }
}

export async function updatePlacementLetters(
  placementLetters: PlacementLetter[]
): Promise<string[]> {
  const table = base("Applications");
  const updatedRecordIds: string[] = [];

  for (const letter of placementLetters) {
    try {
      // Find the record ID for the student
      const records = await table
        .select({
          maxRecords: 1,
          filterByFormula: `{Matric Number} = "${letter.matricNo}"`,
        })
        .firstPage();

      if (records.length === 0) {
        console.warn(`No record found for student: ${letter.matricNo}`);
        continue;
      }

      const recordId = records[0].id;

      // Update the record with the placement letter attachment
      await table.update(recordId, {
        "Placement Letter": [
          {
            url: letter.url,
            filename: letter.fileName,
          },
        ],
      } as any);

      console.log(`Updated record for ${letter.matricNo}`);
      updatedRecordIds.push(recordId);
    } catch (error) {
      console.error(`Error updating record for ${letter.matricNo}:`, error);
    }
  }

  return updatedRecordIds;
}
