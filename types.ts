
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export enum ApplicationStatus {
  SUBMITTED = 'SUBMITTED',
  VERIFIED = 'VERIFIED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string;
  enrollmentNumber?: string;
  profileData?: {
    qualification: string;
    income: number;
    gpa: string;
    department: string;
  };
}

export interface Scholarship {
  id: string;
  name: string;
  description: string;
  eligibility: string;
  amount: number;
  deadline: string;
  isActive: boolean;
  category: string;
  requiredDocuments: string[];
}

export interface Document {
  id: string;
  type: string;
  fileName: string;
  uploadDate: string;
}

export interface Application {
  id: string;
  userId: string;
  scholarshipId: string;
  status: ApplicationStatus;
  appliedDate: string;
  aadhaarNumber?: string;
  documents?: Document[];
  notes?: string;
}
