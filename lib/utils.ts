import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import * as pdfjs from "pdfjs-dist";
import { getFileUrlFromDropbox, listPlacementLetterFiles } from "./dropbox";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// pdfjs.GlobalWorkerOptions.workerSrc =
//   "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js";

// async function extractNameFromPdf(pdfUrl: string): Promise<string> {
//   try {
//     // Load the PDF document
//     const loadingTask = pdfjs.getDocument({
//       url: pdfUrl,
//       disableAutoFetch: false,
//       disableStream: false,
//       disableRange: false,
//       cMapUrl: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/cmaps/",
//       cMapPacked: true,
//     });

//     const pdfDocument = await loadingTask.promise;

//     // We only need the first page
//     const page = await pdfDocument.getPage(1);

//     // Get the text content
//     const textContent = await page.getTextContent();
//     // Extract the full name from index 10
//     if (textContent.items.length > 10) {
//       const fullname = textContent.items[10].str.trim();
//       return fullname;
//     } else {
//       // If the expected structure is different, try to find the name by analyzing content
//       // This is a fallback mechanism
//       const allText = textContent.items
//         .map((item) => ("str" in item ? item.str : ""))
//         .join(" ");

//       // Look for common patterns in placement letters
//       // This assumes the name appears after "Dear" or similar
//       const dearMatch = allText.match(/Dear\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/);
//       if (dearMatch && dearMatch[1]) {
//         return dearMatch[1].trim();
//       }

//       // Return the first line as a last resort
//       return textContent.items.length > 0 && "str" in textContent.items[0]
//         ? textContent.items[0].str.trim()
//         : "Name not found";
//     }
//   } catch (error) {
//     console.error("Error extracting name from PDF:", error);
//     return "Error extracting name";
//   }
// }

// export async function processAllPlacementLettersSequentially(): Promise<
//   Array<{ matricNo: string; url: string; fileName: string }>
// > {
//   try {
//     console.log("Starting to process all placement letters sequentially...");

//     // Get all PDF files in the folder
//     let pdfFiles = await listPlacementLetterFiles();

//     // For testing, only process the first file
//     // pdfFiles = pdfFiles.slice(0, 1);
//     // console.log(`Testing with only the first file: ${pdfFiles[0]}`);

//     // Array to store results
//     const results: Array<{ matricNo: string; url: string; fileName: string }> =
//       [];

//     // Process files one by one
//     for (let i = 0; i < pdfFiles.length; i++) {
//       const fileName = pdfFiles[i];
//       console.log(`Processing file ${i + 1}/${pdfFiles.length}: ${fileName}`);

//       try {
//         // Get file URL
//         const url = await getFileUrlFromDropbox(fileName);
//         console.log(url, "url");
//         // Extract name from PDF
//         const matricNo = await extractNameFromPdf(url);

//         results.push({ matricNo, url, fileName });
//       } catch (error) {
//         console.error(`Error processing ${fileName}:`, error);
//         results.push({ matricNo: "Error processing file", url: "", fileName });
//       }

//       // Add a small delay between files to avoid rate limiting
//       if (i < pdfFiles.length - 1) {
//         await new Promise((resolve) => setTimeout(resolve, 500));
//       }
//     }

//     console.log(`Finished processing ${results.length} placement letter PDFs`);
//     return results;
//   } catch (error) {
//     console.error("Error processing placement letters:", error);
//     throw new Error(`Failed to process placement letters: ${error.message}`);
//   }
// }
