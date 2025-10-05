import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

function assertProviderEnv(varName: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${varName}`);
  }
  return value;
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: assertProviderEnv("GOOGLE_CLIENT_ID", GOOGLE_CLIENT_ID),
      clientSecret: assertProviderEnv("GOOGLE_CLIENT_SECRET", GOOGLE_CLIENT_SECRET),
    }),
  ],
  session: { strategy: "jwt" },
};
