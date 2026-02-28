import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value;

  // Protect all dashboard routes
  if (pathname.startsWith("/dashboard")) {
    if (!accessToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const payload = await decodeJWT(accessToken) as { role?: string } | null;
      const role = payload?.role?.toLowerCase();
      
      console.log(`Middleware: Path=${pathname}, Role=${role}`);

      if (pathname.startsWith("/dashboard/admin") && role !== "admin") {
        console.warn(`Middleware: Unauthorized access to admin dashboard by ${role}`);
        return NextResponse.redirect(new URL("/", request.url));
      }

      if (pathname.startsWith("/dashboard/user") && role !== "user") {
        console.warn(`Middleware: Unauthorized access to user dashboard by ${role}`);
        return NextResponse.redirect(new URL("/", request.url));
      }
    } catch (error) {
      console.error("Middleware Auth Error:", error);
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

// Simple JWT decoder for Edge Runtime (base64)
async function decodeJWT(token: string) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
