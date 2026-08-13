import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

const secret = process.env.NEXTAUTH_SECRET;
if (!secret) {
  throw new Error("NEXTAUTH_SECRET is not set");
}

export const authOptions: NextAuthOptions = {
  secret,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
          });

          if (
            user?.passwordHash &&
            (await bcrypt.compare(credentials.password, user.passwordHash))
          ) {
            return {
              id: user.id,
              name: user.name ?? credentials.email,
              email: user.email,
              image: `https://avatar.vercel.sh/${encodeURIComponent(user.email)}`,
            };
          }
        } catch (error) {
          console.error("Auth DB lookup failed:", error);
        }

        // Demo Authenticated User — only enabled outside production so the
        // demo never blocks login, without allowing open login in production.
        if (process.env.NODE_ENV !== "production") {
          return {
            id: "usr_101",
            name: "Tyrell (Lead Architect)",
            email: credentials.email,
            image: "https://avatar.vercel.sh/tyrell",
          };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async session({ session, token }: any) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.name = token.name;
        session.user.email = token.email;
      }
      return session;
    },
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
};
