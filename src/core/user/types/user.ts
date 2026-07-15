export interface CurrentUser {
  id: string;

  firstname: string;
  lastname: string;

  email: string;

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