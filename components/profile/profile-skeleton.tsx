export function ProfileSkeleton() {
  return (
    <div className="min-h-screen text-white p-4 md:p-8">
      {/* <div className="h-10 w-48 bg-gray-700 rounded-md animate-pulse mb-8"></div> */}
      <h1 className="text-3xl md:text-4xl font-bold mb-8">Your Profile</h1>

      <div className="bg-gray-blue border-none max-w-2xl mx-auto rounded-lg p-6">
        <div className="h-8 w-64 bg-gray-700 rounded-md animate-pulse mb-8"></div>

        <div className="space-y-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-2">
              <div className="h-5 w-5 bg-pink rounded-full animate-pulse"></div>
              <div className="h-5 w-32 bg-gray-700 rounded-md animate-pulse"></div>
              <div className="flex-1 h-5 bg-gray-700 rounded-md animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
