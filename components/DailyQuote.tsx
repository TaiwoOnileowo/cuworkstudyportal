"use client";
import { Card } from "@/components/ui/card";
import { processAllPlacementLettersSequentially } from "@/lib/utils";
import { Quote } from "lucide-react";
import { toast } from "react-toastify";

const DailyQuote = () => {
  const handleApprove = async () => {
    try {
      // const fullText = await approve();
      const fullText = await processAllPlacementLettersSequentially();
      // const fullText = await updatePlacementLetters();
      console.log(fullText);
      toast.success("Approved Successfully");
    } catch (error) {
      toast.error("Failed to get Full text");
      console.error(error);
    }
  };
  return (
    <Card className="p-6 bg-[#20232e] border-none shadow-lg">
      {/* <Button onClick={handleApprove}>Approve</Button> */}
      <div className="flex items-start gap-4">
        <Quote className="text-[#cc8899] h-10 w-10 flex-shrink-0 mt-1" />
        <div>
          <h2 className="text-xl font-semibold text-[rgba(0,187,144,0.9)] mb-2">
            Quote of the Day
          </h2>
          <p className="text-white/90 italic">
            "Success is not final, failure is not fatal: It is the courage to
            continue that counts."
          </p>
          <p className="text-sm text-white/70 mt-2">— Winston Churchill</p>
        </div>
      </div>
    </Card>
  );
};
export default DailyQuote;
