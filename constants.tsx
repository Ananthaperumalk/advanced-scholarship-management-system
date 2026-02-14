
import { Scholarship, User, UserRole, Application, ApplicationStatus } from './types';

export const MOCK_USERS: User[] = [
  { 
    id: 'u1', 
    name: 'John Student', 
    email: 'student@college.edu', 
    password: 'password123',
    role: UserRole.STUDENT,
    enrollmentNumber: 'CS21BTECH045',
    profileData: {
      qualification: 'B.Tech 3rd Year',
      income: 180000,
      gpa: '8.5',
      department: 'Computer Science'
    }
  },
  { 
    id: 'u2', 
    name: 'System Admin', 
    email: 'admin@college.edu', 
    password: 'adminpassword',
    role: UserRole.ADMIN 
  },
];

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 's1',
    name: 'Merit-Based Excellence Award',
    description: 'Awarded to top performers in technical departments to foster academic excellence.',
    eligibility: 'Min GPA 8.0, No active backlogs',
    amount: 25000,
    deadline: '2024-12-15',
    isActive: true,
    category: 'Merit',
    requiredDocuments: ['Semester Marksheet', 'Identity Proof', 'Passport Size Photo']
  },
  {
    id: 's2',
    name: 'Financial Support Grant',
    description: 'Supporting students from low-income backgrounds to ensure continuity in education.',
    eligibility: 'Annual Income < 2 LPA, Regular attendance',
    amount: 40000,
    deadline: '2024-11-30',
    isActive: true,
    category: 'Need-Based',
    requiredDocuments: ['Income Certificate', 'BPL Card (if any)', 'Previous Year Marksheet']
  },
  {
    id: 's3',
    name: 'Departmental Research Scholarship',
    description: 'For students engaging in active research projects under faculty supervision.',
    eligibility: 'Recommendation from HOD, Research proposal required',
    amount: 15000,
    deadline: '2025-01-20',
    isActive: true,
    category: 'Research',
    requiredDocuments: ['HOD Recommendation Letter', 'Project Proposal', 'Statement of Purpose']
  }
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'app1',
    userId: 'u1',
    scholarshipId: 's1',
    status: ApplicationStatus.SUBMITTED,
    appliedDate: '2024-10-10',
    aadhaarNumber: '1234-5678-9012'
  }
];
