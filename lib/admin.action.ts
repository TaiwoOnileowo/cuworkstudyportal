// "use server";

// import { base } from "./airtable";

// export async function approve(): Promise<string[]> {
//   const table = base("Applications");
//   const updatedRecordIds: string[] = [];

//   // Process each placement letter
//   for (const letter of placementLetters) {
//     try {
//       // Step 1: Find the record ID for the student
//       const records = await table
//         .select({
//           maxRecords: 1,
//           filterByFormula: `{Matric Number} = "${letter.matricNo}"`,
//         })
//         .firstPage();

//       if (records.length === 0) {
//         console.warn(`No record found for student: ${letter.matricNo}`);
//         continue;
//       }

//       const recordId = records[0].id;

//       await table.update(recordId, {
//         "Application Status": "Approved",
//       });

//       console.log(`Updated record for ${letter.matricNo}`);
//       updatedRecordIds.push(recordId);
//     } catch (error) {
//       console.error(`Error updating record for ${letter.matricNo}:`, error);
//     }
//   }

//   return updatedRecordIds;
// }
// export async function updatePlacementLetters(): Promise<string[]> {
//   const table = base("Applications");
//   const updatedRecordIds: string[] = [];

//   // Process each placement letter
//   for (const letter of placementLetters) {
//     try {
//       // Step 1: Find the record ID for the student
//       const records = await table
//         .select({
//           maxRecords: 1,
//           filterByFormula: `{Matric Number} = "${letter.matricNo}"`,
//         })
//         .firstPage();

//       if (records.length === 0) {
//         console.warn(`No record found for student: ${letter.matricNo}`);
//         continue;
//       }

//       const recordId = records[0].id;

//       // Step 2: Update the record with the placement letter attachment
//       await table.update(recordId, {
//         "Placement Letter": [
//           {
//             url: letter.url,
//             filename: letter.fileName,
//           },
//         ],
//       });

//       console.log(`Updated record for ${letter.matricNo}`);
//       updatedRecordIds.push(recordId);
//     } catch (error) {
//       console.error(`Error updating record for ${letter.matricNo}:`, error);
//     }
//   }

//   return updatedRecordIds;
// }
