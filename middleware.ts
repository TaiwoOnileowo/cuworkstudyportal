import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Define unprotected routes
  const unProtectedPaths = [
    /^\/sign-in/,
    /^\/reset-password/,
    /^\/forgot-password/,
    /^\/api\/airtable/, // Add your Airtable API route here
  ];

  // Check if the current path is unprotected
  const isUnprotected = unProtectedPaths.some((path) => path.test(pathname));

  if (
    pathname.startsWith("/api/uploadthing") ||
    pathname.startsWith("/api/airtable")
  ) {
    return NextResponse.next();
  }

  // Run authentication only for protected routes
  if (!isUnprotected && pathname) {
    const session = await auth();
    console.log(session, "session");

    // If no session, handle unauthorized access
    if (!session) {
      console.log("Unauthorized access");
      if (pathname.startsWith("/api")) {
        return NextResponse.json(
          { error: "Unauthorized" },
          { status: 401, headers: { "Content-Type": "application/json" } }
        );
      }

      const redirectUrl = new URL("/sign-in", req.url);
      return NextResponse.redirect(redirectUrl);
    }

    // Attach session to request headers for downstream use
    const res = NextResponse.next();
    res.headers.set("x-user-session", JSON.stringify(session));
    return res;
  }

  // Allow access to unprotected routes
  return NextResponse.next();
}

// Update the matcher to exclude your airtable API route
export const config = {
  matcher: [
    "/((?!_next|api/airtable|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api(?!/airtable)|trpc)(.*)",
  ],
};
