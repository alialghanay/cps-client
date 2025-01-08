declare module "management" {
  type MedicalFacilityType =
    | "hospital"
    | "clinic"
    | "laboratory"
    | "diagnostic_center"
    | "pharmacy"
    | "nursing_home"
    | "rehabilitation_center"
    | "healthcare_center"
    | "urgent_care"
    | "specialized_hospital"
    | "mental_health_facility"
    | "surgical_center"
    | "imaging_center"
    | "blood_bank"
    | "dialysis_center"
    | "medical_office"
    | "other";

  interface GetMedicalFacility {
    id: number;
    name: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    type: MedicalFacilityType;
  }

  interface PostMedicalFacility {
    name: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    type: MedicalFacilityType;
  }

  interface PutMedicalFacility {
    name: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    type: MedicalFacilityType;
  }

  interface DeleteMedicalFacility {
    id: number;
  }

  interface PatchMedicalFacility {
    id: number;
    name?: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
    type?: MedicalFacilityType;
  }

  interface GetDepartment {
    id: number;
    name: string;
    description: string;
  }

  interface PostDepartment {
    name: string;
    description: string;
  }

  interface PutDepartment {
    id: number;
    name: string;
    description: string;
  }

  interface DeleteDepartment {
    id: number;
  }

  interface PatchDepartment {
    id: number;
    name?: string;
    description?: string;
  }

  interface GetNationality {
    id: number;
    code: string;
    name: string;
    country: string;
  }

  interface PostNationality {
    name: string;
    code: string;
    country: string;
  }

  interface PutNationality {
    id: number;
    name: string;
    code: string;
    country: string;
  }

  interface DeleteNationality {
    id: number;
  }

  interface PatchNationality {
    id: number;
    name?: string;
    code?: string;
    country?: string;
  }

  interface GetCity {
    id: number;
    name: string;
    country: number;
  }

  interface PostCity {
    name: string;
    country: number;
  }

  interface PutCity {
    id: number;
    name: string;
    country: number;
  }

  interface DeleteCity {
    id: number;
  }

  interface PatchCity {
    id: number;
    name?: string;
    country?: number;
  }

  interface GetTumor {
    id: number;
    name: string;
  }

  interface PostTumor {
    name: string;
  }

  interface PutTumor {
    id: number;
    name: string;
  }

  interface DeleteTumor {
    id: number;
  }

  interface PatchTumor {
    id: number;
    name?: string;
  }

  type SystemType = "organ" | "cytology";

  interface GetSystem {
    id: number;
    name: string;
    type: SystemType;
  }

  interface PostSystem {
    name: string;
    type: SystemType;
  }

  interface PutSystem {
    id: number;
    name: string;
    type: SystemType;
  }

  interface DeleteSystem {
    id: number;
  }

  interface PatchSystem {
    id: number;
    name?: string;
    type?: SystemType;
  }

  interface GetCytology {
    id: number;
    name: string;
    system: number;
  }

  interface PostCytology {
    name: string;
    system: number;
  }

  interface PutCytology {
    id: number;
    name: string;
    system: number;
  }

  interface DeleteCytology {
    id: number;
  }

  interface PatchCytology {
    id: number;
    name?: string;
    system?: number;
  }

  interface GetOrgan {
    id: number;
    name: string;
    system: number;
  }

  interface PostOrgan {
    name: string;
    system: number;
  }

  interface PutOrgan {
    id: number;
    name: string;
    system: number;
  }

  interface DeleteOrgan {
    id: number;
  }

  interface PatchOrgan {
    id: number;
    name?: string;
    system?: number;
  }

  interface GetSubOrgan {
    id: number;
    name: string;
    organ: number;
  }

  interface PostSubOrgan {
    name: string;
    organ: number;
  }

  interface PutSubOrgan {
    id: number;
    name: string;
    organ: number;
  }

  interface DeleteSubOrgan {
    id: number;
  }

  interface PatchSubOrgan {
    id: number;
    name?: string;
    organ?: number;
  }
}
