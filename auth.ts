import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { ZodError } from "zod";
import { signInSchema } from "./lib/validations/signin";
// Import the client version instead of the direct Airtable version
import { getUserFromDb } from "./lib/airtable-client";

declare module "next-auth" {
  interface Session {
    user: {
      name: string | null | undefined;
      id: string;
      image: string;
      email: string;
      recordId?: string;
    };
  }
  interface User {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    recordId?: string;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      id: "credentials",
      credentials: {
        name: {},
        email: {},
        password: {},
        type: {},
      },
      authorize: async (credentials) => {
        try {
          let user = null;
          console.log(credentials, "credentials----");

          const { email, password } = await signInSchema.parseAsync(
            credentials
          );

          user = await getUserFromDb(email, password);

          if (!user) {
            throw new Error("Invalid email or password");
          }
          return user;
        } catch (error) {
          console.error("Authorize error:", error);

          if (error instanceof ZodError) {
            throw new Error("Invalid input format");
          }

          throw error;
        }
      },
    }),
  ],
  debug: true,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.recordId = user.recordId;
      }
      token.exp = Math.floor(Date.now() / 1000) + 2592000;
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id as string;
      session.user.email = token.email as string;
      session.user.name = token.name as string;
      session.user.recordId = token.recordId as string;
      return session;
    },
  },

  pages: {
    error: "/auth/error",
    signIn: "/sign-in",
  },
});
