declare module "file" {
  import {
    GetPatient,
    PatchPatient,
    PostPatient,
    PostPatientResponse,
    PutPatient,
  } from "next-auth";
  // sample
  type SampleType =
    | "histology"
    | "second_openion"
    | "genetic"
    | "cytology"
    | "immunohistochemistry"
    | "revision";
  interface GetSample {
    id: number;
    sampleSource: number;
    sampleDate: string;
    sampleType: SampleType;
    specimen: string;
    image: string;
  }

  interface PostSample {
    sampleSource: number;
    sampleDate: string;
    sampleType: SampleType;
    specimen: string;
    image: File | null;
  }

  interface PutSample {
    id: number;
    sampleSource: number;
    sampleDate: string;
    sampleType: SampleType;
    specimen: string;
    image: File | null;
  }

  interface DeleteSample {
    id: number;
  }

  interface PatchSample {
    id?: number;
    sampleSource?: number;
    sampleDate?: string;
    sampleType?: SampleType;
    specimen?: string;
    image?: File | null;
  }

  // clinic data
  interface GetClinicData {
    id: number;
    histroy: string;
    hivStatus: boolean;
    hcvStatus: boolean;
    hbvStatus: boolean;
    medicalFacility: number;
    medicalFacilityName: string;
    department: number;
    doctor: string;
  }

  interface PostClinicData {
    histroy: string;
    hivStatus: boolean;
    hcvStatus: boolean;
    hbvStatus: boolean;
    medicalFacility: number;
    department: number;
    doctor: string;
  }

  interface PutClinicData {
    id: number;
    histroy: string;
    hivStatus: boolean;
    hcvStatus: boolean;
    hbvStatus: boolean;
    medicalFacility: number;
    department: number;
    doctor: string;
  }

  interface DeleteClinicData {
    id: number;
  }

  interface PatchClinicData {
    id?: number;
    histroy?: string;
    hivStatus?: boolean;
    hcvStatus?: boolean;
    hbvStatus?: boolean;
    medicalFacility?: number;
    department?: number;
    doctor?: number;
  }
  type dataEntry = {
    id: number;
    username: string;
    email: string;
    role: string;
  };

  interface GetDiagnoses {
    id: number;
    dataEntry: dataEntry;
    macroscopic: string;
    microscopic: string;
    reserve: string;
    timestamp: string;
    isApproved: boolean;
    diagnosis: string;
    sho: number;
    toummorType: number;
    referringDoctors: number[];
  }

  interface PostDiagnoses {
    macroscopic: string;
    microscopic: string;
    reserve: string;
    diagnosis: string;
    isApproved: boolean;
    sho: number;
    toummorType: number;
    referringDoctors: number[];
  }

  interface PutDiagnoses {
    id: number;
    macroscopic: string;
    microscopic: string;
    reserve: string;
    diagnosis: string;
    isApproved: boolean;
    sho: number;
    toummorType: number;
    referringDoctors: number[];
  }

  interface DeleteDiagnoses {
    id: number;
  }

  interface PatchDiagnoses {
    id?: number;
    macroscopic?: string;
    microscopic?: string;
    reserve?: string;
    diagnosis?: string;
    isApproved?: boolean;
    sho?: number;
    toummorType?: number;
    referringDoctors?: number[];
  }

  // file oprations

  type FileStatus = "pending" | "waiting_approval" | "ready_download";

  interface GetFile {
    id: number;
    createdBy: dataEntry;
    updatedBy: dataEntry;
    status: FileStatus;
    fileNo: string;
    patient: GetPatient;
    clinicData: GetClinicData;
    sample: GetSample[];
    createdAt: string;
  }

  interface PostFile {
    patient: PostPatient;
    clinicData: PostClinicData;
    sample: PostSample[];
  }

  interface PostFileResponse {
    id: number;
    status: FileStatus;
    fileNo: string;
    patient: PostPatientResponse; // response with password
    clinicData: GetClinicData;
    diagnosis: GetDiagnoses;
    sample: GetSample[];
    createdAt: string;
  }

  interface PutFile {
    id: number;
    patient: PutPatient;
    clinicData: PutClinicData;
    sample: PutSample[];
  }

  interface DeleteFile {
    id: number;
  }

  interface PatchFile {
    id?: number;
    patient?: PatchPatient;
    clinicData?: PatchClinicData;
    sample?: PatchSample[];
  }

  // file reception
  interface GetFileReception extends GetFile {}
  interface PostFileReception extends PostFile {}
  interface PutFileReception extends PutFile {}
  interface DeleteFileReception extends DeleteFile {}
  interface PatchFileReception extends PatchFile {}

  // file diagnoses
  interface GetFileDiagnoses extends GetFile {
    diagnosis: GetDiagnoses;
  }
  interface PostFileDiagnoses extends PostFile {
    diagnosis: PostDiagnoses;
  }
  interface PutFileDiagnoses extends PutFile {
    diagnosis: PutDiagnoses;
  }
  interface DeleteFileDiagnoses extends DeleteFile {}
  interface PatchFileDiagnoses extends PatchFile {
    diagnosis: PatchDiagnoses;
  }

  // file report
  interface GetFileReport extends GetFileDiagnoses {}
  interface PostFileReport extends PostFileDiagnoses {}
  interface PutFileReport extends PutFileDiagnoses {}
  interface DeleteFileReport extends DeleteFile {}
  interface PatchFileReport extends PatchFileDiagnoses {}
}
