declare module "state" {
  import { ForgetPassword } from "next-auth";
  type DjangoError = {
    [field: string]: string[];
    non_field_errors?: string[];
  };

  type DjangoMessageResponse = {
    detail: string;
  };

  // states
  interface State {
    isLoading: boolean;
    Error: string | null;
  }

  interface UserState extends State {
    forgetPassword: ForgetPassword | null;
  }
}
