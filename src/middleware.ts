import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Define protected routes that require authentication
const isProtectedRoute = createRouteMatcher([
    "/dashboard(.*)",
    "/admin(.*)",
    "/saved(.*)",
]);

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
    "/",
    "/properties(.*)",
    "/property/(.*)",
    "/about",
    "/contact",
    "/sign-in(.*)",
    "/sign-up(.*)",
    "/api/properties(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
    // If the route is protected and user is not authenticated, redirect to sign-in
    if (isProtectedRoute(req)) {
        await auth.protect();
    }
});

export const config = {
    matcher: [
        // Skip Next.js internals and static files
        "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};
