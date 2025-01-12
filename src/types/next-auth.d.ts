import NextAuth, { DefaultSession } from "next-auth";
declare module "next-auth" {
  type userType = "admin" | "doctor" | "patient" | "reception";

  interface User {
    id: number;
    name: string;
    username: string;
    userType: userType;
    refresh: string;
    access: string;
  }

  interface Session {
    user: User;
  }

  interface ForgetPassword {
    step: 1 | 2 | 3;
    requestData:
      | ForgetPasswordStepOneRequest
      | ForgetPasswordStepTwoRequest
      | ForgetPasswordStepThreeRequest;
    responseData:
      | ForgetPasswordStepOneResponse
      | ForgetPasswordStepTwoResponse
      | ForgetPasswordStepThreeResponse;
  }

  type ForgetPasswordStepOneRequest = {
    step: 1;
    email: string;
    username: string;
    userType: userType;
  };

  type ForgetPasswordStepOneResponse = {
    detail: string;
  };

  type ForgetPasswordStepTwoRequest = {
    step: 2;
    email: string;
    username: string;
    userType: userType;
    otpCode: string;
  };

  type ForgetPasswordStepTwoResponse = {
    token: string;
    detail: string;
  };

  type ForgetPasswordStepThreeRequest = {
    step: 3;
    token: string;
    newPassword: string;
    repeatPassword: string;
  };

  type ForgetPasswordStepThreeResponse = {
    detail: string;
  };

  interface ToggleUserActive {
    id: number;
    isActive: boolean;
  }

  // doctor
  type DocotorRole = "sho" | "specialist" | "consultant";

  interface GetDoctor {
    id: number;
    username: string;
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
    role: DocotorRole;
    isActive: boolean;
  }

  interface PostDoctor {
    username: string;
    password: string;
    firstName: string;
    middleName: string;
    lastName: string;
    email: string;
    role: DocotorRole;
    phoneNumber: string;
    address: string;
  }

  interface PutDoctor {
    id: number;
    username: string;
    firstName: string;
    middleName: string;
    lastName: string;
    email: string;
    role: DocotorRole;
    phoneNumber: string;
    address: string;
  }

  interface DeleteDoctor {
    id: number;
  }

  interface PatchDoctor {
    id: number;
    username?: string;
    password?: string;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    email?: string;
    role?: DocotorRole;
    phoneNumber?: string;
    address?: string;
    isActive?: boolean;
  }

  // staff
  type StaffRole = "Admin" | "Reception";

  interface GetStaff {
    id: number;
    username: string;
    name: string;
    email: string;
    role: StaffRole;
    isActive: boolean;
  }

  // admin
  interface GetAdmin {
    id: number;
    lastLogin: string;
    username: string;
    name: string;
    email: string;
    isActive: boolean;
    dateJoined: string;
  }

  interface PostAdmin {
    username: string;
    password: string;
    firstName: string;
    lastName: string;
    email: string;
  }

  interface PutAdmin {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
  }

  interface DeleteAdmin {
    id: number;
  }

  interface PatchAdmin {
    id: number;
    username?: string;
    password?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    isActive?: boolean;
  }

  // reception
  interface GetReception {
    id: number;
    username: string;
    name: string;
    role: "Reception";
    isActive: boolean;
  }

  interface PostReception {
    username: string;
    password: string;
    firstName: string;
    lastName: string;
    email: string;
  }

  interface PutReception {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
  }

  interface DeleteReception {
    id: number;
  }

  interface PatchReception {
    id: number;
    username?: string;
    password?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    isActive?: boolean;
  }

  // patient

  type Gender = "male" | "female";
  interface GetPatient {
    id: number;
    username: string;
    name: string;
    fullNameInArabic: string;
    motherName: string;
    gender: Gender;
    birthDate: string;
    nationality: number;
    idOrPassport: string;
    city: number;
    residence: number;
    address: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
    dateJoined: string;
  }

  interface PostPatient {
    firstName: string;
    middleName: string;
    lastName: string;
    fullNameInArabic: string;
    motherName?: string;
    gender: Gender;
    birthDate: string;
    nationality: number;
    nationalId?: string;
    passportNumber?: string;
    city: number;
    residence?: number;
    address?: string;
    email: string;
    phoneNumber: string;
  }

  interface PostPatientResponse extends GetPatient {
    password: string;
  }

  interface PutPatient {
    id: number;
    firstName: string;
    middleName: string;
    lastName: string;
    fullNameInArabic: string;
    motherName?: string;
    gender: Gender;
    birthDate: string;
    nationality: number;
    nationalId?: string;
    passportNumber?: string;
    city: number;
    residence?: number;
    address?: string;
    email: string;
    phoneNumber: string;
  }

  interface DeletePatient {
    id: number;
  }

  interface PatchPatient {
    id: number;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    fullNameInArabic?: string;
    motherName?: string;
    gender?: Gender;
    birthDate?: string;
    nationality?: number;
    nationalId?: string;
    passportNumber?: string;
    city?: number;
    residence?: number;
    address?: string;
    email?: string;
    phoneNumber?: string;
  }
}
