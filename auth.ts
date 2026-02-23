import NextAuth from "next-auth";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    {
      id: "okta",
      name: "Okta",
      type: "oidc",
      issuer: process.env.OKTA_ISSUER,
      clientId: process.env.OKTA_CLIENT_ID,
      clientSecret: process.env.OKTA_CLIENT_SECRET,
    },
  ],
  callbacks: {
    authorized({ auth, request }) {
      // Allow auth bypass in non-production environments
      if (
        process.env.BYPASS_AUTH === "true" &&
        process.env.NODE_ENV !== "production"
      ) {
        return true;
      }
      return !!auth?.user;
    },
  },
});
