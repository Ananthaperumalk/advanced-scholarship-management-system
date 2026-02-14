
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AdminDashboard from './components/AdminDashboard';
import StudentView from './components/StudentView';
import ApplicationForm from './components/ApplicationForm';
import { User, UserRole, Scholarship, Application, ApplicationStatus } from './types';
import { apiService } from './services/apiService';
import { MOCK_USERS } from './constants'; // Keep MOCK_USERS only for initial fallback search in fallback logic if needed, though service handles it.

const App: React.FC = () => {
  // Data State
  const [allUsers, setAllUsers] = useState<User[]>(MOCK_USERS); // Still useful to keep track of local users if register is mocked
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('');
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [showApplyForm, setShowApplyForm] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Auth & Registration State
  const [loginRole, setLoginRole] = useState<UserRole | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [enrollmentNumber, setEnrollmentNumber] = useState('');
  const [qualification, setQualification] = useState('B.Tech 1st Year');
  const [income, setIncome] = useState('');
  const [gpa, setGpa] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Initial Data Fetch
  useEffect(() => {
    const loadData = async () => {
      try {
        const [loadedScholarships, loadedApplications] = await Promise.all([
          apiService.getScholarships(),
          apiService.getApplications(currentUser?.id, currentUser?.role)
        ]);
        setScholarships(loadedScholarships);
        setApplications(loadedApplications);
      } catch (err) {
        console.error("Failed to load initial data", err);
      }
    };

    if (currentUser) {
      loadData();
    }
  }, [currentUser]); // Reload when user changes

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const user = await apiService.login(email, password, loginRole!);
      
      if (user) {
        setCurrentUser(user);
        if (user.role === UserRole.ADMIN) setActiveTab('dashboard');
        else setActiveTab('my-profile');
      } else {
        setError('Invalid college email or password for this role.');
      }
    } catch (err) {
      setError('Login failed. Please check connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Basic local check before calling service
    if (allUsers.find(u => u.email === email)) {
      setError('An account with this email already exists (Local Check).');
      setIsLoading(false);
      return;
    }

    const newUser: User = {
      id: `u-${Date.now()}`,
      name,
      email,
      password,
      role: loginRole || UserRole.STUDENT,
      enrollmentNumber: loginRole === UserRole.STUDENT ? enrollmentNumber : undefined,
      profileData: loginRole === UserRole.STUDENT ? {
        qualification,
        income: Number(income),
        gpa,
        department
      } : undefined
    };

    try {
      const createdUser = await apiService.register(newUser);
      setAllUsers([...allUsers, createdUser]); // Update local state for immediate feedback
      setSuccess(`${loginRole === UserRole.ADMIN ? 'Admin' : 'Student'} account created successfully!`);
      setIsSignUp(false);
      setName('');
      setEnrollmentNumber('');
      setIncome('');
      setGpa('');
    } catch (err) {
      setError("Registration failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const submitApplication = async (scholarshipId: string, data: any) => {
    const formattedAadhaar = data.aadhaar.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3');
    const newApp: Application = {
      id: `REQ-${Math.floor(Math.random() * 10000)}`,
      userId: currentUser?.id || 'guest',
      scholarshipId,
      status: ApplicationStatus.SUBMITTED,
      appliedDate: new Date().toISOString().split('T')[0],
      aadhaarNumber: formattedAadhaar
    };

    try {
      const savedApp = await apiService.submitApplication(newApp);
      setApplications([savedApp, ...applications]);
      setShowApplyForm(null);
      setActiveTab('my-requests');
    } catch (err) {
      alert("Failed to submit application");
    }
  };

  const updateApplicationStatus = async (id: string, status: ApplicationStatus) => {
    // Optimistic Update
    setApplications(apps => apps.map(a => a.id === id ? { ...a, status } : a));
    
    try {
      await apiService.updateApplicationStatus(id, status);
    } catch (err) {
      console.error("Failed to update status on backend");
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-100 via-white to-emerald-100">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl w-full max-w-lg border border-teal-100 transform transition-all">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-zinc-900 tracking-tighter mb-2">Scholarly</h1>
            <p className="text-zinc-500 font-medium">Scholarship Management System</p>
          </div>
          
          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-700 text-sm font-bold rounded-2xl text-center animate-bounce">
              {success}
            </div>
          )}

          {!loginRole ? (
            <div className="grid gap-4">
              <p className="text-center text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Select Access Point</p>
              <button 
                onClick={() => setLoginRole(UserRole.STUDENT)}
                className="group w-full p-6 bg-white border-2 border-zinc-100 rounded-3xl text-left hover:border-teal-600 hover:bg-teal-50/50 transition-all flex items-center justify-center"
              >
                <div>
                  <h3 className="font-black text-zinc-800 group-hover:text-teal-600 transition-colors text-lg">Student Portal</h3>
                </div>
              </button>
              
              <button 
                onClick={() => setLoginRole(UserRole.ADMIN)}
                className="group w-full p-6 bg-white border-2 border-zinc-100 rounded-3xl text-left hover:border-teal-600 hover:bg-teal-50/50 transition-all flex items-center justify-center"
              >
                <div>
                  <h3 className="font-black text-zinc-800 group-hover:text-teal-600 transition-colors text-lg">Admin Portal</h3>
                </div>
              </button>
            </div>
          ) : (
            <div className="animate-fadeIn">
              <div className="flex justify-between items-center mb-6">
                <button 
                  type="button"
                  onClick={() => { setLoginRole(null); setError(''); setIsSignUp(false); }}
                  className="text-xs font-bold text-teal-600 hover:underline flex items-center gap-1"
                >
                  &larr; Back
                </button>
                <h2 className="text-xl font-bold text-zinc-800">
                  {isSignUp ? `Create ${loginRole === UserRole.ADMIN ? 'Admin' : 'Student'} Account` : `${loginRole === UserRole.ADMIN ? 'Admin' : 'Student'} Login`}
                </h2>
              </div>

              <form onSubmit={isSignUp ? handleSignUpSubmit : handleLoginSubmit} className="space-y-4">
                {isSignUp && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" required
                      placeholder="Name"
                      className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all text-sm font-medium"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                )}
                
                {isSignUp && loginRole === UserRole.STUDENT && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Enrollment / Roll Number</label>
                    <input 
                      type="text" required
                      placeholder="e.g. CS21BTECH001"
                      className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all text-sm font-medium"
                      value={enrollmentNumber}
                      onChange={(e) => setEnrollmentNumber(e.target.value)}
                    />
                  </div>
                )}

                {isSignUp && loginRole === UserRole.STUDENT && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">GPA</label>
                      <input 
                        type="text" required
                        placeholder="8.5"
                        className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all text-sm font-medium"
                        value={gpa}
                        onChange={(e) => setGpa(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Income</label>
                      <input 
                        type="number" required
                        placeholder="INR"
                        className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all text-sm font-medium"
                        value={income}
                        onChange={(e) => setIncome(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">College Email</label>
                  <input 
                    type="email" required
                    placeholder="id@college.edu"
                    className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Password</label>
                  <input 
                    type="password" required
                    placeholder="••••••••"
                    className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all font-medium"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {error && <p className="text-red-500 text-[10px] font-bold uppercase tracking-wide bg-red-50 p-3 rounded-xl border border-red-100">{error}</p>}

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-teal-600 text-white rounded-2xl font-bold hover:bg-teal-700 transition-all shadow-xl shadow-teal-100 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Connecting...' : (isSignUp ? 'Sign Up' : 'Sign In')}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-zinc-500">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"} {' '}
                <button 
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-teal-600 font-bold hover:underline"
                >
                  {isSignUp ? 'Sign In' : 'Create an account'}
                </button>
              </p>
            </div>
          )}

          <div className="mt-10 text-center">
            <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-[0.3em]">Institutional Access Control</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-zinc-50">
      <Sidebar 
        role={currentUser.role} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userName={currentUser.name}
      />
      
      <main className="flex-1 ml-64 p-10">
        <div className="max-w-6xl mx-auto">
          {currentUser.role === UserRole.ADMIN && (
            <>
              {activeTab === 'dashboard' && <AdminDashboard applications={applications} scholarships={scholarships} adminUser={currentUser} users={allUsers} />}
              
              {activeTab === 'schemes' && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-3xl font-black text-zinc-900 tracking-tight">Active Scholarship Schemes</h2>
                      <p className="text-zinc-500 font-medium">Manage and monitor institutional grants.</p>
                    </div>
                    <button className="px-6 py-3 bg-teal-600 text-white rounded-2xl font-bold hover:bg-teal-700 transition-all shadow-xl shadow-teal-100">
                      + Create New Scheme
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {scholarships.map(s => (
                      <div key={s.id} className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-100">Active</span>
                          <p className="text-lg font-bold text-zinc-900">₹{s.amount.toLocaleString()}</p>
                        </div>
                        <h4 className="text-lg font-bold text-zinc-800 mb-2">{s.name}</h4>
                        <p className="text-sm text-zinc-500 mb-6">{s.description}</p>
                        <div className="flex gap-2">
                          <button className="flex-1 py-2 bg-zinc-50 text-zinc-600 rounded-xl text-xs font-bold hover:bg-zinc-100 transition-colors">Edit Criteria</button>
                          <button className="px-4 py-2 text-red-600 rounded-xl text-xs font-bold hover:bg-red-50 transition-colors">Archive</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'pending-requests' && (
                <div className="space-y-8 animate-fadeIn">
                  <h2 className="text-3xl font-black text-zinc-900 tracking-tight">Approve Scholarship Requests</h2>
                  <div className="bg-white rounded-[2.5rem] shadow-sm border border-zinc-100 overflow-hidden">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-zinc-50/50">
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Student</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Scheme</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Aadhaar</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {applications.filter(a => a.status === ApplicationStatus.SUBMITTED).map(app => {
                          const s = scholarships.find(sc => sc.id === app.scholarshipId);
                          const applicant = allUsers.find(u => u.id === app.userId) || { name: 'Unknown', enrollmentNumber: 'N/A', email: 'N/A' };
                          return (
                            <tr key={app.id} className="hover:bg-zinc-50/30 transition-colors">
                              <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 bg-teal-100 rounded-2xl flex items-center justify-center font-bold text-teal-700">
                                    {applicant.name.charAt(0)}
                                  </div>
                                  <div>
                                    <p className="font-bold text-zinc-800">{applicant.name}</p>
                                    <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                                      {applicant.enrollmentNumber ? `Roll: ${applicant.enrollmentNumber}` : applicant.email}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-8 py-6">
                                <span className="text-sm font-bold text-zinc-700">{s?.name}</span>
                              </td>
                              <td className="px-8 py-6">
                                <span className="text-xs font-black tracking-widest text-zinc-600 bg-zinc-100 px-3 py-1.5 rounded-lg border border-zinc-200">
                                  {app.aadhaarNumber}
                                </span>
                              </td>
                              <td className="px-8 py-6">
                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => updateApplicationStatus(app.id, ApplicationStatus.APPROVED)}
                                    className="px-4 py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 shadow-lg shadow-green-100"
                                  >
                                    Approve
                                  </button>
                                  <button 
                                    onClick={() => updateApplicationStatus(app.id, ApplicationStatus.REJECTED)}
                                    className="px-4 py-2 bg-white border border-red-100 text-red-600 rounded-xl text-xs font-bold hover:bg-red-50"
                                  >
                                    Reject
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

          {currentUser.role === UserRole.STUDENT && (
            <StudentView 
              user={currentUser}
              scholarships={scholarships} 
              applications={applications.filter(a => a.userId === currentUser.id)} 
              onApply={(id) => setShowApplyForm(id)}
              activeTab={activeTab}
            />
          )}
        </div>
      </main>

      {showApplyForm && (
        <ApplicationForm 
          scholarship={scholarships.find(s => s.id === showApplyForm)!} 
          onClose={() => setShowApplyForm(null)}
          onSubmit={(data) => submitApplication(showApplyForm, data)}
        />
      )}
    </div>
  );
};

export default App;
