import { PostFileResponse } from "file";

const file: PostFileResponse = {
  id: 1,
  status: "pending",
  fileNo: "H 1 2025",
  patient: {
    id: 1,
    name: "Ahmed Ali Mohammed",
    fullNameInArabic: "أحمد علي محمد",
    motherName: "Fatima Hassan",
    gender: "male",
    birthDate: "1995-08-15",
    nationality: 1,
    idOrPassport: "A123456789",
    city: 10,
    residence: 5,
    address: "123 Main Street, Tripoli",
    email: "ahmed.mohammed@example.com",
    phoneNumber: "0912345678",
    password: "123456",
    username: "ahmed.ali",
    isActive: true,
    dateJoined: "2020-01-01",
  },
  clinicData: {
    id: 1,
    histroy: "Patient has a history of mild hypertension.",
    hivStatus: false,
    hcvStatus: false,
    hbvStatus: true,
    medicalFacility: 2,
    medicalFacilityName: "Tripoli Medical Center",
    department: 4,
    doctor: "Dr. Saif Al-Islam",
  },
  sample: [
    {
      id: 1,
      sampleSource: 3,
      sampleDate: "2025-02-03",
      sampleType: "cytology",
      specimen: "Blood sample for routine tests",
      image: "",
    },
    {
      id: 2,
      sampleSource: 5,
      sampleDate: "2025-02-01",
      sampleType: "genetic",
      specimen: "Genetic sample for DNA analysis",
      image: "",
    },
  ],
  createdAt: "2025-02-01T12:00:00",
};

export default file;
