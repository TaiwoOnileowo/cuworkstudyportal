// "use server";
// import { Dropbox } from "dropbox";
// import { fetch } from "undici";

// // Initialize Dropbox client
// const dropboxToken = process.env.DROPBOX_TOKEN;
// const dbx = new Dropbox({
//   accessToken: dropboxToken,
//   fetch: fetch,
// });
// export async function listPlacementLetterFiles(): Promise<string[]> {
//   try {
//     const folderPath = "/Printeaze/PlacementLetters2";
//     const response = await dbx.filesListFolder({
//       path: folderPath,
//     });

//     // Filter for only PDF files
//     const pdfFiles = response.result.entries
//       .filter(
//         (entry) =>
//           entry[".tag"] === "file" && entry.name.toLowerCase().endsWith(".pdf")
//       )
//       .map((file) => file.name);

//     console.log(`Found ${pdfFiles.length} PDF files in the folder`);
//     return pdfFiles;
//   } catch (error) {
//     console.error("Error listing placement letter files:", error);
//     throw new Error(`Failed to list placement letter files: ${error.message}`);
//   }
// }

// export async function getFileUrlFromDropbox(fileName: string): Promise<string> {
//   try {
//     const filePath = `/Printeaze/PlacementLetters2/${fileName}`;

//     // Try to get an existing shared link first
//     try {
//       const existingLinks = await dbx.sharingListSharedLinks({
//         path: filePath,
//       });

//       if (existingLinks.result.links && existingLinks.result.links.length > 0) {
//         const existingUrl = existingLinks.result.links[0].url;
//         // Convert to direct download URL
//         return existingUrl
//           .replace("www.dropbox.com", "dl.dropboxusercontent.com")
//           .replace("?dl=0", "?raw=1");
//       }
//     } catch (listError) {
//       console.log(`No existing links for ${fileName}, creating new one`);
//     }

//     // Create a new shared link
//     try {
//       const linkResponse = await dbx.sharingCreateSharedLinkWithSettings({
//         path: filePath,
//         settings: {
//           requested_visibility: { ".tag": "public" },
//         },
//       });

//       // Convert to a direct download link
//       return linkResponse.result.url
//         .replace("www.dropbox.com", "dl.dropboxusercontent.com")
//         .replace("?dl=0", "?raw=1");
//     } catch (shareError) {
//       console.error(`Error creating shared link for ${fileName}:`, shareError);

//       // Fall back to temporary link
//       const tempLink = await dbx.filesGetTemporaryLink({
//         path: filePath,
//       });

//       return tempLink.result.link;
//     }
//   } catch (error: any) {
//     console.error(`Error getting URL for ${fileName}:`, error);
//     throw new Error(`Failed to get URL for ${fileName}: ${error.message}`);
//   }
// }
