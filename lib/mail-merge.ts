import { StudentPlacementData } from "@/types";
import Docxtemplater from "docxtemplater";
import PizZip from "pizzip";
export class MailMergeService {
  static async generateDocument(
    templateBuffer: ArrayBuffer,
    studentData: StudentPlacementData
  ): Promise<Buffer> {
    try {
      const zip = new PizZip(templateBuffer);
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });

      console.log("Generating document for:", studentData.fullName, doc);
      // Prepare context data for the template
      const context = {
        fullName: studentData.fullName,
        matricNumber: studentData.matricNumber,
        program: studentData.program,
        level: studentData.level,
        placement: studentData.placement,
        // currentDate: new Date().toLocaleDateString("en-US", {
        //   year: "numeric",
        //   month: "long",
        //   day: "numeric",
        // }),
        // Add more fields as needed
      };

      doc.setData(context);
      doc.render();

      const buffer = doc.getZip().generate({
        type: "nodebuffer",
        compression: "DEFLATE",
      });

      return buffer;
    } catch (error) {
      console.error("Error generating document:", error);
      throw new Error(
        `Failed to generate document for ${studentData.fullName}`
      );
    }
  }
}
