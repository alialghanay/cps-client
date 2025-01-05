import NextAuth, { DefaultSession } from "next-auth";
declare module "next-auth" {
  type userType = "admin" | "doctor" | "patient" | "reception";

  interface User {
    id: number;
    name: string;
    username: string;
    user_type: userType;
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
    user_type: userType;
  };

  type ForgetPasswordStepOneResponse = {
    detail: string;
  };

  type ForgetPasswordStepTwoRequest = {
    step: 2;
    email: string;
    username: string;
    user_type: userType;
    otp_code: string;
  };

  type ForgetPasswordStepTwoResponse = {
    token: string;
    detail: string;
  };

  type ForgetPasswordStepThreeRequest = {
    step: 3;
    token: string;
    new_password: string;
    repeat_password: string;
  };

  type ForgetPasswordStepThreeResponse = {
    detail: string;
  };
}
