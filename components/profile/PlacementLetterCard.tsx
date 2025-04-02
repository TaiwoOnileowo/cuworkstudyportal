"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Printer, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PlacementLetterCardProps {
  studentName: string;
  matricNumber: string;
  placementOffice: string;
}

export function PlacementLetterCard({
  studentName,
  matricNumber,
  placementOffice,
}: PlacementLetterCardProps) {
  const handlePrintLetter = () => {
    // // Trigger file download
    // const fileUrl = "/placement-letter.docx"; // Local file path
    // const anchor = document.createElement("a");
    // anchor.href = fileUrl;
    // anchor.download = `Placement_Letter_${matricNumber}.docx`;
    // anchor.click();
    // // Redirect to Telegram bot after a short delay
    // setTimeout(() => {
    // }, 1000);
    // window.location.href = ;
  };

  return (
    <Card className="bg-gray-blue border-none max-w-2xl mx-auto mt-8 overflow-hidden ">
      <CardHeader className="pb-2 relative">
        <div className="absolute top-4 right-4">
          <div className="relative h-8 w-24">
            <Image
              src="/printeaze2.svg"
              alt="Printeaze Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>
        <CardTitle className="text-2xl text-white flex items-center gap-2">
          <FileText className="h-6 w-6" />
          Placement Letter
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-gradient-to-br from-[#1a1d2c] to-[#2d2a3e] p-4 rounded-lg border border-pink/20 mb-4">
          <h3 className="text-lg font-medium text-white mb-2">
            Print Your Placement Letter
          </h3>
          <p className="text-gray-300 text-sm mb-4">
            Need a physical copy of your placement letter? Print it instantly
            with Printeaze - the campus printing service that simplifies campus
            printing
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-800/50 p-3 rounded-md">
              <p className="text-xs text-gray-400">Student Name</p>
              <p className="font-medium text-white">{studentName}</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded-md">
              <p className="text-xs text-gray-400">Matric Number</p>
              <p className="font-medium text-white">{matricNumber}</p>
            </div>
            <div className="bg-gray-800/50 p-3 rounded-md col-span-1 md:col-span-2">
              <p className="text-xs text-gray-400">Placement Office</p>
              <p className="font-medium text-white">{placementOffice}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="bg-pink hover:bg-pink/90 text-white flex-1 flex items-center justify-center"
              asChild
            >
              <a
                href={`https://t.me/printeaze_bot?start=file-pl-${matricNumber}`}
              >
                <Printer className="mr-2 h-4 w-4" />
                Print with Printeaze
              </a>
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700"
              asChild
            >
              <Link href="https://printeaze.com">
                <ExternalLink className="mr-2 h-4 w-4" />
                Learn more
              </Link>
            </Button>
          </div>
        </div>

        {/* <div className="flex items-center justify-between bg-[#232635] px-4 py-2 rounded-md text-sm">
          <span className="text-gray-400">Campus delivery available</span>
          <span className="font-medium text-pink">15% Student Discount</span>
        </div> */}
      </CardContent>
    </Card>
  );
}
