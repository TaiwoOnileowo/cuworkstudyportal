"use server";

import { base } from "@/lib/airtable";
import { PlacementLetter, StudentPlacementData } from "@/types";

export async function getShortlistedStudents(): Promise<
  StudentPlacementData[]
> {
  const table = base("Applications");
  const students: StudentPlacementData[] = [];

  // if (matricNumbers.length === 0) return students;

  try {
    // Build a case-insensitive regex that matches any of the target matric numbers exactly
    // const escapeForRegex = (s: string) =>
    //   s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    // const pattern = matricNumbers.map(escapeForRegex).join("|");
    // const formula = `REGEX_MATCH({Matric Number}, "(?i)^(${pattern})$")`;

    // const records = await table
    //   .select({
    //     filterByFormula: formula,
    //     fields: ["Full Name", "Program", "Matric Number", "Level", "Placement"],
    //   })
    //   .all();

    const records = await table
      .select({
        filterByFormula: `{Should Shortlist?} = "Yes"`,
        fields: ["Full Name", "Program", "Matric Number", "Level", "Placement", "Placement Letter", "Application Status"],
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
          applicationStatus: (fields["Application Status"] as string) || "",
          hasPlacementLetter:
            Array.isArray(fields["Placement Letter"]) &&
            fields["Placement Letter"].length > 0,
        });
      } else {
        console.warn(
          `Record ${record.id} is missing a Matric Number, skipping.`,
        );
      }
    }

    // Log any matric numbers that were not found
    // const foundSet = new Set(students.map((s) => s.matricNumber.toUpperCase()));
    // const missing = matricNumbers.filter((m) => !foundSet.has(m.toUpperCase()));
    // if (missing.length > 0) {
    //   console.warn(`Missing ${missing.length} matric numbers:`, missing);
    // }

    console.log(`Found ${students.length} students for mail merge.`);
    return students;
  } catch (error) {
    console.error("Error fetching students by matric numbers:", error);
    throw new Error("Failed to fetch student data from Airtable");
  }
}

export async function updateApplicationStatus() {
  const table = base("Applications");
  const students = await getShortlistedStudents();
  for await (const student of students) {
    if (student.applicationStatus === "Approved") {
      console.log(
        `Skipping ${student.fullName} — application status already Approved.`,
      );
      continue;
    }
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
  placementLetters: PlacementLetter[],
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
