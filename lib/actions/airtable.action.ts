"use server";

import { base } from "@/lib/airtable";
import { PlacementLetter, StudentPlacementData } from "@/types";

export async function getShortlistedStudents(): Promise<
  StudentPlacementData[]
> {
  const table = base("Applications");
  const students: StudentPlacementData[] = [];

  // const matricNumbers: string[] = [
  //   "22AA030468",
  //   "22AA030429",
  //   "23AC032807",
  //   "23CA033859",
  //   "24AH034465",
  //   "23CP033881",
  //   "22AH030187",
  //   "24AB034894",
  //   "23AG032708",
  //   "24PCG02869",
  //   "23AH032367",
  //   "23BB032523",
  //   "23AH032382",
  //   "23CN033777",
  //   "23CC034012",
  //   "22CM031504",
  //   "23CI033246",
  //   "23CI033245",
  //   "22AH030202",
  //   "23CN033809",
  //   "23BE033078",
  //   "22AA030484",
  //   "23AH032355",
  //   "23AF032926",
  //   "23AB032738",
  //   "23AK032423",
  //   "23AH032363",
  //   "22cg031832",
  //   "23BE033017",
  //   "23BE032980",
  //   "22CM031420",
  //   "23CI033206",
  //   "23CN033748",
  //   "23CN033799",
  //   "23CN033779",
  //   "24PCA02804",
  //   "23BB032508",
  //   "22BB030323",
  //   "23CP033915",
  //   "22ah030258",
  //   "22CJ031108",
  //   "24PCP02810",
  // ];
  const matricNumbers: string[] = [
    "22AA030408",
    "23CP033881",
    "22AH030187",
    "23AH032382",
    "23BE033017",
    "23BE032980",
    "24CN035945"
  ];
  if (matricNumbers.length === 0) return students;

  try {
    // Build a case-insensitive regex that matches any of the target matric numbers exactly
    const escapeForRegex = (s: string) =>
      s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    const pattern = matricNumbers.map(escapeForRegex).join("|");
    const formula = `REGEX_MATCH({Matric Number}, "(?i)^(${pattern})$")`;

    const records = await table
      .select({
        filterByFormula: formula,
        fields: ["Full Name", "Program", "Matric Number", "Level", "Placement"],
      })
      .all();

    // const records = await table
    // .select({
    //   filterByFormula: `{Should Shortlist?} = "Yes"`,
    //   fields: ["Full Name", "Program", "Matric Number", "Level", "Placement"],
    // })
    // .all();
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

    // Log any matric numbers that were not found
    const foundSet = new Set(students.map((s) => s.matricNumber.toUpperCase()));
    const missing = matricNumbers.filter((m) => !foundSet.has(m.toUpperCase()));
    if (missing.length > 0) {
      console.warn(`Missing ${missing.length} matric numbers:`, missing);
    }

    console.log(`Found ${students.length} students matching matric numbers`);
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
