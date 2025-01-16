declare module "state" {
  import {
    GetTumorDistribution,
    GetFilesCreatedOverTime,
    GetSampleTypeAnalysis,
    GetStatusDistribution,
  } from "analysis";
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
  import { GetFile, PostFileResponse } from "file";

  /** Shared error formats from Django */
  export type DjangoError = {
    [field: string]: string[];
    nonFieldErrors?: string[];
  };

  export type DjangoMessageResponse = {
    detail: string;
  };

  export interface DjangoPaginated<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
  }

  /** Base interface for loading/error states */
  export interface State {
    isLoading: boolean;
    Error: string | null;
  }

  /** UserSlice State */
  export interface UserState extends State {
    forgetPassword: ForgetPassword | null;
    doctors: DjangoPaginated<GetDoctor> | null;
    doctor: GetDoctor | null;
    employees: DjangoPaginated<GetEmployee> | null;
    employee: GetEmployee | null;
    dataEntryList: INames[];
    shoList: INames[];
  }

  /** ManagementSlice State */
  export interface ManagementState extends State {
    medcalFacilities: DjangoPaginated<GetMedicalFacility> | null;
    medcalFacilityNames: INames[];
    departmentsNames: INames[];
    sampleSource: INames[];
    departments: DjangoPaginated<GetDepartment> | null;
    cities: GetCity[] | null;
    nationalities: GetNationality[] | null;
    cytologies: DjangoPaginated<GetCytology> | null;
    subOrgans: DjangoPaginated<GetSubOrgan> | null;
    tumors: INames[];
  }

  /**
   * Updated FileSlice State
   * - `files`: standard list of File objects
   * - `file`: single item for detail view
   * - `postFileResponse`: newly created file response
   */
  export interface FileState extends State {
    files: DjangoPaginated<GetFile> | null;
    file: GetFile | null;
    postFileResponse: PostFileResponse | null;
    reportResponse: string | null;
  }

  /**
   * AnalysisSlice State
   */

  export interface AnalysisState extends State {
    tumorDistribution: GetChart[];
    sampleTypeAnalysis: GetChart[];
    statusDistribution: GetChart[];
    filesCreatedOverTime: GetChart[];
    speechText: string;
  }

  /** UI Slice State */
  export interface UiState {
    search?: string;
    isDialogOpen: boolean;
  }
}
