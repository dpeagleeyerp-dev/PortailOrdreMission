import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {

  interface Session {

    user: {

      id: string;

      firstname: string;
      lastname: string;

      role: string;

      fonction?: string | null;
      grade?: string | null;
      service?: string | null;

      telephone?: string | null;

      residenceAdministrative?: string | null;
      residenceFamiliale?: string | null;

      immatriculation?: string | null;
      puissanceFiscale?: string | null;

      signaturePath?: string | null;

    } & DefaultSession["user"];

  }

  interface User {

    id: string;

    firstname: string;
    lastname: string;

    role: string;

    fonction?: string | null;
    grade?: string | null;
    service?: string | null;

    telephone?: string | null;

    residenceAdministrative?: string | null;
    residenceFamiliale?: string | null;

    immatriculation?: string | null;
    puissanceFiscale?: string | null;

    signaturePath?: string | null;

  }

}

declare module "next-auth/jwt" {

  interface JWT {

    id: string;

    firstname: string;
    lastname: string;

    role: string;

    fonction?: string | null;
    grade?: string | null;
    service?: string | null;

    telephone?: string | null;

    residenceAdministrative?: string | null;
    residenceFamiliale?: string | null;

    immatriculation?: string | null;
    puissanceFiscale?: string | null;

    signaturePath?: string | null;

  }

}import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {

  interface Session {

    user: {

      id: string;

      firstname: string;
      lastname: string;

      role: string;

      fonction?: string | null;
      grade?: string | null;
      service?: string | null;

      telephone?: string | null;

      residenceAdministrative?: string | null;
      residenceFamiliale?: string | null;

      immatriculation?: string | null;
      puissanceFiscale?: string | null;

      signaturePath?: string | null;

    } & DefaultSession["user"];

  }

  interface User {

    id: string;

    firstname: string;
    lastname: string;

    role: string;

    fonction?: string | null;
    grade?: string | null;
    service?: string | null;

    telephone?: string | null;

    residenceAdministrative?: string | null;
    residenceFamiliale?: string | null;

    immatriculation?: string | null;
    puissanceFiscale?: string | null;

    signaturePath?: string | null;

  }

}

declare module "next-auth/jwt" {

  interface JWT {

    id: string;

    firstname: string;
    lastname: string;

    role: string;

    fonction?: string | null;
    grade?: string | null;
    service?: string | null;

    telephone?: string | null;

    residenceAdministrative?: string | null;
    residenceFamiliale?: string | null;

    immatriculation?: string | null;
    puissanceFiscale?: string | null;

    signaturePath?: string | null;

  }

}