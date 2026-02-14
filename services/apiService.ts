
import { User, Scholarship, Application, UserRole, ApplicationStatus } from '../types';
import { MOCK_USERS, MOCK_SCHOLARSHIPS, MOCK_APPLICATIONS } from '../constants';

const API_BASE_URL = 'http://localhost:8080/api';

// Helper to handle API requests with Mock Fallback
async function fetchWithFallback<T>(
  endpoint: string, 
  options: RequestInit = {}, 
  mockData: T
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`Backend connection failed for ${endpoint}. Using Mock Data.`, error);
    // Simulate network delay for realistic feel even when using mocks
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockData;
  }
}

export const apiService = {
  // --- Auth ---
  login: async (email: string, password: string, role: UserRole): Promise<User | null> => {
    try {
      // Try backend login
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      
      if (response.ok) return await response.json();
      throw new Error("Backend login failed");
    } catch (e) {
      // Fallback to Mock
      console.warn("Using Mock Login");
      const user = MOCK_USERS.find(u => u.email === email && u.password === password && u.role === role);
      return user || null;
    }
  },

  register: async (user: User): Promise<User> => {
    // We send the user object to backend
    return fetchWithFallback('/auth/register', {
      method: 'POST',
      body: JSON.stringify(user)
    }, user);
  },

  // --- Scholarships ---
  getScholarships: async (): Promise<Scholarship[]> => {
    return fetchWithFallback('/scholarships', {}, MOCK_SCHOLARSHIPS);
  },

  // --- Applications ---
  getApplications: async (userId?: string, role?: UserRole): Promise<Application[]> => {
    let endpoint = '/applications';
    let mockResult = MOCK_APPLICATIONS;

    // Filter logic for mock fallback
    if (role === UserRole.STUDENT && userId) {
      endpoint += `?userId=${userId}`;
      mockResult = MOCK_APPLICATIONS.filter(a => a.userId === userId);
    }

    return fetchWithFallback(endpoint, {}, mockResult);
  },

  submitApplication: async (application: Application): Promise<Application> => {
    // Mock update for fallback list
    MOCK_APPLICATIONS.unshift(application);
    
    return fetchWithFallback('/applications', {
      method: 'POST',
      body: JSON.stringify(application)
    }, application);
  },

  updateApplicationStatus: async (id: string, status: ApplicationStatus): Promise<void> => {
    // Mock update
    const index = MOCK_APPLICATIONS.findIndex(a => a.id === id);
    if (index !== -1) {
      MOCK_APPLICATIONS[index].status = status;
    }

    try {
      await fetch(`${API_BASE_URL}/applications/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
    } catch (e) {
      console.warn("Using Mock Status Update");
    }
  }
};
