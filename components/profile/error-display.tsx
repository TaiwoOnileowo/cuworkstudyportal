import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorDisplay({ message, onRetry }: ErrorDisplayProps) {
  return (
    <div className="min-h-screen text-white p-4 md:p-8 flex flex-col items-center justify-center">
      <div className="bg-gray-blue border-none max-w-2xl mx-auto rounded-lg p-8 text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
        <p className="text-white/80 mb-6">{message}</p>
        {onRetry && (
          <Button
            onClick={onRetry}
            className="bg-pink hover:bg-pink/80 text-white"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}
