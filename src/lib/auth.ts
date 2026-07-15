import type { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import bcrypt from "bcrypt";

import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),

  session: {
    strategy: "jwt",
  },

  providers: [
    CredentialsProvider({
      name: "credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Mot de passe",
          type: "password",
        },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email,
          },
        });

        if (!user) {
          return null;
        }

        const passwordMatch = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!passwordMatch) {
          return null;
        }

        return {
          id: user.id,

          firstname: user.firstname,
          lastname: user.lastname,

          email: user.email,

          role: user.role,

          fonction: user.fonction,
          grade: user.grade,
          service: user.service,

          telephone: user.telephone,

          residenceAdministrative: user.residenceAdministrative,
          residenceFamiliale: user.residenceFamiliale,

          immatriculation: user.immatriculation,
          puissanceFiscale: user.puissanceFiscale,

          signaturePath: user.signaturePath,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;

        token.firstname = user.firstname;
        token.lastname = user.lastname;

        token.email = user.email;

        token.role = user.role;

        token.fonction = user.fonction;
        token.grade = user.grade;
        token.service = user.service;

        token.telephone = user.telephone;

        token.residenceAdministrative =
          user.residenceAdministrative;

        token.residenceFamiliale =
          user.residenceFamiliale;

        token.immatriculation =
          user.immatriculation;

        token.puissanceFiscale =
          user.puissanceFiscale;

        token.signaturePath =
          user.signaturePath;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;

        session.user.firstname =
          token.firstname as string;

        session.user.lastname =
          token.lastname as string;

        session.user.email =
          token.email as string;

        session.user.role =
          token.role as string;

        session.user.fonction =
          (token.fonction as string | null) ?? null;

        session.user.grade =
          (token.grade as string | null) ?? null;

        session.user.service =
          (token.service as string | null) ?? null;

        session.user.telephone =
          (token.telephone as string | null) ?? null;

        session.user.residenceAdministrative =
          (token.residenceAdministrative as string | null) ?? null;

        session.user.residenceFamiliale =
          (token.residenceFamiliale as string | null) ?? null;

        session.user.immatriculation =
          (token.immatriculation as string | null) ?? null;

        session.user.puissanceFiscale =
          (token.puissanceFiscale as string | null) ?? null;

        session.user.signaturePath =
          (token.signaturePath as string | null) ?? null;
      }

      return session;
    },
  },

  pages: {
    signIn: "/connexion",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);