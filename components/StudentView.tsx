
import React, { useState } from 'react';
import { Scholarship, Application, ApplicationStatus, User } from '../types';
import ScholarshipRow from './ScholarshipRow';
import ScholarshipDetailsModal from './ScholarshipDetailsModal';

interface StudentViewProps {
  user: User;
  scholarships: Scholarship[];
  applications: Application[];
  onApply: (scholarshipId: string) => void;
  activeTab: string;
}

const StudentView: React.FC<StudentViewProps> = ({ user, scholarships, applications, onApply, activeTab }) => {
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);

  const StudentHeader = () => (
    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-zinc-100 flex items-center justify-between mb-8 overflow-hidden relative">
      <div className="relative z-10">
        <h2 className="text-3xl font-black text-zinc-900 tracking-tight">Welcome, {user.name}</h2>
        <div className="flex items-center gap-3 mt-2">
          <span className="bg-teal-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
            Roll No: {user.enrollmentNumber || user.id}
          </span>
          <span className="text-zinc-400 text-sm font-medium">Verified Academic Profile</span>
        </div>
      </div>
    </div>
  );

  if (activeTab === 'my-profile') {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
        <StudentHeader />
        <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-zinc-100">
          <div className="flex items-center gap-8 mb-10">
            <div className="w-32 h-32 bg-teal-600 rounded-[2.5rem] flex items-center justify-center text-5xl text-white shadow-2xl shadow-teal-200">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-4xl font-black text-zinc-800 tracking-tight">{user.name}</h2>
              <p className="text-zinc-500 font-bold text-lg">{user.email}</p>
              <div className="flex gap-2 mt-4">
                <span className="px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-xs font-black uppercase tracking-widest border border-teal-100">Roll No: {user.enrollmentNumber || 'N/A'}</span>
                <span className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-xs font-black uppercase tracking-widest border border-green-100">Verified Identity</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.3em]">Academic Background</h3>
              <div className="bg-zinc-50/50 p-8 rounded-3xl border border-zinc-100 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                  <span className="text-zinc-500 font-bold text-sm">Enrollment</span>
                  <span className="font-black text-zinc-800">{user.profileData?.qualification}</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                  <span className="text-zinc-500 font-bold text-sm">College Dept.</span>
                  <span className="font-black text-zinc-800">{user.profileData?.department}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500 font-bold text-sm">Current GPA</span>
                  <span className="text-xl font-black text-teal-600">{user.profileData?.gpa} / 10.0</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs font-black text-zinc-400 uppercase tracking-[0.3em]">Institutional Data</h3>
              <div className="bg-zinc-50/50 p-8 rounded-3xl border border-zinc-100 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                  <span className="text-zinc-500 font-bold text-sm">Family Income (Annual)</span>
                  <span className="font-black text-zinc-800">₹{user.profileData?.income.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-500 font-bold text-sm">College Mail</span>
                  <span className="font-black text-zinc-800 text-xs">{user.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'available-scholarships') {
    return (
      <div className="space-y-6 animate-fadeIn">
        <StudentHeader />
        <header className="mb-10">
          <h2 className="text-3xl font-black text-zinc-900 tracking-tight">Available Scholarships</h2>
          <p className="text-zinc-500 font-medium">Automatic eligibility check performed based on your profile.</p>
        </header>

        <div className="space-y-4">
          {scholarships.map(s => {
            const application = applications.find(a => a.scholarshipId === s.id);
            return (
              <ScholarshipRow 
                key={s.id}
                scholarship={s}
                user={user}
                hasApplied={!!application}
                appliedStatus={application?.status}
                onApply={onApply}
                onViewDetails={(sc) => setSelectedScholarship(sc)}
              />
            );
          })}
        </div>

        {selectedScholarship && (
          <ScholarshipDetailsModal 
            scholarship={selectedScholarship} 
            onClose={() => setSelectedScholarship(null)} 
          />
        )}
      </div>
    );
  }

  if (activeTab === 'my-requests') {
    return (
      <div className="space-y-6 animate-fadeIn">
        <StudentHeader />
        <h2 className="text-2xl font-bold text-zinc-800">Your Application History</h2>
        <div className="grid gap-4">
          {applications.map(app => {
            const s = scholarships.find(sc => sc.id === app.scholarshipId);
            return (
              <div key={app.id} className="bg-white p-6 rounded-3xl border border-zinc-100 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
                    app.status === ApplicationStatus.APPROVED ? 'bg-teal-50 text-teal-600' :
                    app.status === ApplicationStatus.REJECTED ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {app.status === ApplicationStatus.APPROVED ? '✅' : '📄'}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800">{s?.name}</h4>
                    <p className="text-xs text-zinc-400">Request ID: {app.id} • Applied {app.appliedDate}</p>
                  </div>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                   app.status === ApplicationStatus.APPROVED ? 'bg-teal-100 text-teal-700 border border-teal-200' :
                   app.status === ApplicationStatus.REJECTED ? 'bg-red-100 text-red-700 border border-red-200' :
                   'bg-blue-100 text-blue-700 border border-blue-200'
                }`}>
                  {app.status.replace('_', ' ')}
                </span>
              </div>
            );
          })}
          {applications.length === 0 && (
            <div className="p-20 text-center bg-white rounded-3xl border border-dashed border-zinc-200">
              <p className="text-zinc-400 font-bold italic">No requests submitted yet.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
};

export default StudentView;
