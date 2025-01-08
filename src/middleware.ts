import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const PUBLIC_PATHS = ["/auth/reset-password", "/connection-error"];

export default function middleware(req: any) {
  const { pathname } = req.nextUrl;

  // Regular expression to match common image extensions
  const imagePattern = /\.(jpg|jpeg|png|gif|bmp|svg)$/i;

  if (PUBLIC_PATHS.includes(pathname) || imagePattern.test(pathname)) {
    return NextResponse.next();
  }

  return withAuth(req, {
    pages: {
      signIn: "/auth/login",
      error: "/auth/error",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public/).*)"],
};
