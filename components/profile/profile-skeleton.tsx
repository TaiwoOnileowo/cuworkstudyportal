import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function ProfileSkeleton() {
  return (
    <div className="text-white p-4 md:p-8">
      <Skeleton className="h-10 w-64 bg-gray-700 mb-8" />

      <Card className="bg-gray-blue border-none max-w-2xl mx-auto">
        <CardHeader>
          <Skeleton className="h-8 w-48 bg-gray-700" />
        </CardHeader>
        <CardContent className="space-y-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-start gap-3">
              <Skeleton className="h-9 w-9 bg-gray-700" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-24 bg-gray-700" />
                <Skeleton className="h-5 w-full bg-gray-700" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-gray-blue border-none max-w-2xl mx-auto mt-8">
        <CardHeader>
          <Skeleton className="h-8 w-48 bg-gray-700" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-40 w-full bg-gray-700 rounded-lg mb-4" />
          <Skeleton className="h-10 w-full bg-gray-700 rounded-md" />
        </CardContent>
      </Card>
    </div>
  );
}
