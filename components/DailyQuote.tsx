import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

const DailyQuote = () => {
  return (
    <Card className="p-6 bg-[#20232e] border-none shadow-lg">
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
