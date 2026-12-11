import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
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

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase().trim() },
        });

        if (!user || !user.passwordHash) {
          return null;
        }

        const isValid = await verifyPassword(
          credentials.password,
          user.passwordHash
        );

        if (!isValid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.namaPengguna,
          namaToko: user.namaToko,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const email = user.email?.toLowerCase().trim();
        if (!email) return false;

        let dbUser = await prisma.user.findUnique({
          where: { email },
        });

        if (!dbUser) {
          dbUser = await prisma.user.create({
            data: {
              email,
              namaPengguna: user.name || email.split("@")[0],
              passwordHash: null,
            },
          });
        }

        user.id = dbUser.id;
        user.name = dbUser.namaPengguna;
        (user as any).namaToko = dbUser.namaToko;
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      // 1. Saat login pertama kali
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.namaPengguna = user.name;
        token.namaToko = (user as any).namaToko;
      }

      // 2. PERBAIKAN: Ketika front-end memanggil update()
      if (trigger === "update" && token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
        });

        if (dbUser) {
          token.name = dbUser.namaPengguna;
          token.namaPengguna = dbUser.namaPengguna;
          token.namaToko = dbUser.namaToko;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        session.user.name = token.name;
        (session.user as any).namaPengguna = token.namaPengguna;
        (session.user as any).namaToko = token.namaToko;
      }
      return session;
    },
  },
};