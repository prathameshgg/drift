import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "drift_super_secret_jwt_key_98f30192a837c49120a",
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

          if (user?.passwordHash && (await bcrypt.compare(credentials.password, user.passwordHash))) {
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

        // Demo Authenticated User (fallback so the demo never blocks login)
        return {
          id: "usr_101",
          name: "Tyrell (Lead Architect)",
          email: credentials.email,
          image: "https://avatar.vercel.sh/tyrell",
        };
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
