export { auth as middleware } from "@/auth";

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api/auth (Auth.js routes)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - robots.txt
     * - llms.txt
     */
    "/((?!api/auth|_next/static|_next/image|favicon\\.ico|robots\\.txt|llms\\.txt).*)",
  ],
};
