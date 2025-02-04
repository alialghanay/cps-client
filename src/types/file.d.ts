declare module "file" {
  import {
    GetPatient,
    PatchPatient,
    PostPatient,
    PostPatientResponse,
    PutPatient,
  } from "next-auth";

  /**
   * -----------------------
   * SAMPLE (histology, etc.)
   * -----------------------
   */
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

  interface PatchSample {
    id?: number;
    sampleSource?: number;
    sampleDate?: string;
    sampleType?: SampleType;
    specimen?: string;
    image?: File | null;
  }

  interface DeleteSample {
    id: number;
  }

  /**
   * -------------------
   * CLINIC DATA (File)
   * -------------------
   */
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

  interface DeleteClinicData {
    id: number;
  }

  /**
   * --------------------------
   * DIAGNOSIS (Embedded/File)
   * --------------------------
   */
  type DataEntry = {
    id: number;
    username: string;
    email: string;
    role: string;
  };

  interface GetDiagnoses {
    id: number;
    macroscopic: string;
    microscopic: string;
    reserve: boolean; // e.g. "positive" or "negative"
    timestamp: string;
    isApproved: boolean;
    diagnosis: string;
    tumorType: number; // FK to a Tumor
  }

  interface PostDiagnoses {
    macroscopic: string;
    microscopic: string;
    reserve: boolean;
    diagnosis: string;
    isApproved: boolean;
    tumorType: number;
  }

  interface PutDiagnoses {
    id: number;
    macroscopic: string;
    microscopic: string;
    reserve: boolean;
    diagnosis: string;
    isApproved: boolean;
    tumorType: number;
  }

  interface PatchDiagnoses {
    id?: number;
    macroscopic?: string;
    microscopic?: string;
    reserve?: boolean;
    diagnosis?: string;
    isApproved?: boolean;
    tumorType?: number;
  }

  interface DeleteDiagnoses {
    id: number;
  }

  /**
   * -------------------------
   * FILE MODEL (Main Entry)
   * -------------------------
   */
  type FileStatus =
    | "pending"
    | "assigned" // newly added
    | "waiting_approval"
    | "ready_download";

  interface GetFile {
    id: number;
    updatedBy: DataEntry;
    status: FileStatus;
    fileNo: string;
    patient: GetPatient;
    clinicData: GetClinicData;
    diagnosis?: GetDiagnoses; // If present
    sample: GetSample[];
    createdAt: string;
    createdBy: DataEntry;
    assignedDataEntry?: DataEntry;
    assignedSho?: DataEntry;
  }

  interface PostFile {
    patient: PostPatient;
    clinicData: PostClinicData;
    sample: PostSample[];
    // diagnosis is optional at creation
    diagnosis?: PostDiagnoses;
  }

  interface PostFileResponse {
    id: number;
    status: FileStatus;
    fileNo: string;
    patient: PostPatientResponse; // includes auto-generated password
    clinicData: GetClinicData;
    diagnosis?: GetDiagnoses;
    sample: GetSample[];
    createdAt: string;
  }

  interface PutFile {
    id: number;
    patient: PutPatient;
    clinicData: PutClinicData;
    sample: PutSample[];
    // optional: diagnosis updates
    diagnosis?: PutDiagnoses | PostDiagnoses;
  }

  interface PatchFile {
    id?: number;
    patient?: PatchPatient;
    clinicData?: PatchClinicData;
    sample?: PatchSample[];
    // optional: diagnosis?
    diagnosis?: PatchDiagnoses;
  }

  interface DeleteFile {
    id: number;
  }

  interface AssignFile {
    id: number;
    shoId?: number;
    dataEntryId?: number;
  }

  interface ApproveFile {
    id: number;
    isApproved: boolean;
  }
}
