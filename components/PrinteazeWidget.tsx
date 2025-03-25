import Image from "next/image";
import { Button } from "./ui/button";
import { ExternalLink, Printer } from "lucide-react";
import Link from "next/link";

const PrinteazeWidget = () => {
  const handlePrintNow = () => {
    // Trigger file download
    const fileUrl = "/attendance-sheet.docx"; // Local file path
    const anchor = document.createElement("a");
    anchor.href = fileUrl;
    anchor.download = "Work_Study_Attendance_Sheet.docx"; // Set a default name
    anchor.click();

    // Redirect to Telegram bot after a short delay
    setTimeout(() => {
      window.location.href = "https://t.me/printeaze_bot?start=file-wsas";
    }, 1000);
  };
  return (
    <div className="mx-4 mb-6 overflow-hidden rounded-xl border border-pink/30 bg-gradient-to-br from-[#1a1d2c] to-[#2d2a3e] shadow-lg">
      <div className="p-4">
        <div className="flex items-center  mb-3">
          <div className="relative h-8 w-24">
            <Image
              src="/printeaze2.svg"
              alt="Printeaze Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <h3 className="text-white font-semibold mb-2">
          Print Attendance Sheet
        </h3>
        <p className="text-gray-300 text-sm mb-3">
          Get your attendance sheet printed with ease, speed and convenience!
        </p>

        <div className="flex space-x-2">
          <Button
            className="w-full bg-pink hover:bg-pink/90 text-white flex items-center justify-center"
            size="sm"
            onClick={handlePrintNow}
          >
            <Printer className="mr-1 h-4 w-4" />
            Print Now
          </Button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <Link href={"https://printeaze.com/"}>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* <div className="bg-[#232635] px-4 py-2 text-xs text-gray-400 flex items-center justify-between">
        <span>Campus delivery available</span>
        <span className="font-medium text-pink">20% OFF</span>
      </div> */}
    </div>
  );
};
export default PrinteazeWidget;
