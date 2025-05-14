import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAppForUser } from "./lib/firebase/serverApp";

export async function middleware(req: NextRequest) {
  const { currentUser } = await getAuthenticatedAppForUser();
  const currentPath = req.nextUrl.pathname;

  // If user is authenticated
  if (currentUser) {
    const idTokenResult = await currentUser.getIdTokenResult();
    const isAdmin = idTokenResult.claims.role === "admin";

    // If user is on login page
    if (currentPath === "/login") {
      // Redirect admin to /admin
      if (isAdmin) {
        return NextResponse.redirect(new URL("/admin", req.url));
      }
      // Redirect regular users to home
      return NextResponse.redirect(new URL("/events", req.url));
    }

    // If user is not admin and trying to access admin route
    if (currentPath.startsWith("/admin") && !isAdmin) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  } else {
    // If user is not authenticated and trying to access admin route
    if (currentPath.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

// Configure which routes should be handled by the middleware
export const config = {
  matcher: ["/login", "/admin/:path*"],
};
