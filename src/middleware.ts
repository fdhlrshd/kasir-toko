import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isOnboarding = req.nextUrl.pathname.startsWith("/onboarding");

    if (token && !token.namaToko && !isOnboarding) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }

    return NextResponse.next();
  },
  {
    pages: { signIn: "/login" },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/barang/:path*", "/penjualan/:path*", "/riwayat/:path*", "/onboarding/:path*"],
};