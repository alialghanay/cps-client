declare module "state" {
  import { ForgetPassword, GetDoctor, GetStaff } from "next-auth";
  import { GetMedicalFacility } from "management";
  type DjangoError = {
    [field: string]: string[];
    nonFieldErrors?: string[];
  };

  type DjangoMessageResponse = {
    detail: string;
  };

  interface DjangoPaginated<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
  }

  // states
  interface State {
    isLoading: boolean;
    Error: string | null;
  }

  interface UserState extends State {
    forgetPassword: ForgetPassword | null;
    doctors: DjangoPaginated<GetDoctor> | null;
    doctor: GetDoctor | null;
    staffs: DjangoPaginated<GetStaff> | null;
    staff: GetStaff | null;
  }

  interface ManagementState extends State {
    medcalFacilities: DjangoPaginated<GetMedicalFacility> | null;
  }

  interface UiState {
    search?: string;
    isDialogOpen: boolean;
  }
}
