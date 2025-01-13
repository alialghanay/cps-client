declare module "state" {
  import { INames } from "ui";
  import { ForgetPassword, GetDoctor, GetEmployee } from "next-auth";
  import {
    GetDepartment,
    GetMedicalFacility,
    GetCity,
    GetNationality,
    GetCytology,
    GetSubOrgan,
    GetTumor,
  } from "management";
  import { GetFileDiagnoses, GetFileReception, GetFileReport } from "file";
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
    employees: DjangoPaginated<GetEmployee> | null;
    employee: GetEmployee | null;
  }

  interface ManagementState extends State {
    medcalFacilities: DjangoPaginated<GetMedicalFacility> | null;
    medcalFacilityNames: INames[];
    departmentsNames: INames[];
    sampleSource: INames[];
    departments: DjangoPaginated<GetDepartment> | null;
    cities: GetCity[] | null;
    nationalities: GetNationality[] | null;
    cytologies: DjangoPaginated<GetCytology> | null;
    subOrgans: DjangoPaginated<GetSubOrgan> | null;
    tumors: DjangoPaginated<GetTumor> | null;
  }

  interface FileState extends State {
    reports: DjangoPaginated<GetFileReport> | null;
    receptionFiles: DjangoPaginated<GetFileReception> | null;
    receptionFile: GetFileReception | null;
    diagnosesFiles: DjangoPaginated<GetFileDiagnoses> | null;
    postReceptionResponse: PostFileResponse | null;
  }

  interface UiState {
    search?: string;
    isDialogOpen: boolean;
  }
}
