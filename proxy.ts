import { clerkMiddleware } from "@clerk/nextjs/server";

// The proxy only attaches Clerk's session context to each request so that
// `auth()` / `currentUser()` work in server code. Authorization is enforced
// where the protected data is accessed (pages, layouts, API routes), not by
// path matching here.
export default clerkMiddleware();

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
