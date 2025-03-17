import { createUploadthing, type FileRouter } from "uploadthing/server";

import { UTApi } from "uploadthing/server";

const f = createUploadthing();

export const ourFileRouter = {
  pdfUploader: f({ pdf: { maxFileSize: "1GB" } })
    .onUploadError(async ({ error }) => {
      console.error("Upload error", error);
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Upload complete", file);
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;

// Create and export the UTApi instance
export const utapi = new UTApi();
