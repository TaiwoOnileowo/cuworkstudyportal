"use server";

import { MailMergeService } from "@/lib/mail-merge";
import { UTApi } from "uploadthing/server";
import {
  getShortlistedStudents,
  updatePlacementLetters,
} from "./airtable.action";
import { PlacementLetter } from "@/types";

const utapi = new UTApi();

export async function generatePlacementLetters(templateUrl: string) {
  try {
    console.log("Starting mail merge process...");

    // Step 1: Fetch shortlisted students
    const students = await getShortlistedStudents();

    if (students.length === 0) {
      throw new Error("No shortlisted students found");
    }

    // Step 2: Download template
    console.log("Downloading template...");
    const templateResponse = await fetch(templateUrl);
    if (!templateResponse.ok) {
      throw new Error("Failed to download template");
    }
    const templateBuffer = await templateResponse.arrayBuffer();

    // Step 3: Generate documents and upload
    const placementLetters: PlacementLetter[] = [];
    const errors: string[] = [];

    for (let i = 0; i < students.length; i++) {
      const student = students[i];

      if (student.hasPlacementLetter) {
        console.log(
          `Skipping ${student.fullName} — placement letter already exists.`
        );
        continue;
      }

      try {
        console.log(
          `Processing ${i + 1}/${students.length}: ${student.fullName}`
        );

        // Generate document
        const documentBuffer = await MailMergeService.generateDocument(
          templateBuffer,
          student
        );

        // Create file name
        const fileName = `${student.fullName.replace(
          /[^a-zA-Z0-9]/g,
          "_"
        )}_Placement_Letter.docx`;

        // Convert Buffer to File for UploadThing
        const uint8Array =
          documentBuffer instanceof ArrayBuffer
            ? new Uint8Array(documentBuffer)
            : new Uint8Array(documentBuffer as any);
        const file = new File([uint8Array], fileName, {
          type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        });

        // Upload to UploadThing
        const uploadResult = await utapi.uploadFiles([file]);

        if (!uploadResult[0].data?.url) {
          throw new Error("Upload failed - no URL returned");
        }

        placementLetters.push({
          matricNo: student.matricNumber,
          url: uploadResult[0].data.url,
          fileName: fileName,
        });

        console.log(`Generated and uploaded letter for ${student.fullName}`);
      } catch (error) {
        const errorMsg = `Failed to process ${student.fullName}: ${error}`;
        console.error(errorMsg);
        errors.push(errorMsg);
      }
    }

    // Step 4: Update Airtable with generated letters
    console.log("Updating Airtable with placement letters...");
    const updatedRecords = await updatePlacementLetters(placementLetters);

    return {
      success: true,
      message: `Successfully generated ${placementLetters.length} placement letters`,
      processed: placementLetters.length,
      total: students.length,
      errors: errors,
      updatedRecords: updatedRecords.length,
    };
  } catch (error) {
    console.error("Mail merge process failed:", error);
    return {
      success: false,
      message: `Mail merge failed: ${error}`,
      processed: 0,
      total: 0,
      errors: [error?.toString() || "Unknown error"],
      updatedRecords: 0,
    };
  }
}
