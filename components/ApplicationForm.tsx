
import React, { useState } from 'react';
import { Scholarship } from '../types';

interface ApplicationFormProps {
  scholarship: Scholarship;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const ApplicationForm: React.FC<ApplicationFormProps> = ({ scholarship, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    aadhaar: '',
    qualification: '',
    income: '',
  });
  const [isAadhaarVerified, setIsAadhaarVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const handleAadhaarVerify = () => {
    if (formData.aadhaar.length === 12) {
      setVerifying(true);
      setTimeout(() => {
        setVerifying(false);
        setIsAadhaarVerified(true);
      }, 1500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAadhaarVerified) {
      alert("Please verify your Aadhaar number first.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-zinc-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-scaleIn border border-zinc-100">
        <div className="p-8 border-b border-zinc-100 flex items-center justify-between bg-teal-600 text-white">
          <div>
            <h2 className="text-2xl font-black">Submit Application</h2>
            <p className="text-teal-100 text-sm font-medium">{scholarship.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-3xl">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 overflow-y-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Full Name</label>
              <input 
                required
                type="text" 
                placeholder="Student Name"
                className="w-full p-4 rounded-2xl border border-zinc-200 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all font-semibold text-zinc-700"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">College Email</label>
              <input 
                required
                type="email" 
                placeholder="name@college.edu"
                className="w-full p-4 rounded-2xl border border-zinc-200 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all font-semibold text-zinc-700"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="p-8 bg-zinc-50 rounded-[2rem] border border-zinc-100 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Aadhaar Card Verification</label>
                {isAadhaarVerified && (
                  <span className="text-[10px] font-black text-green-600 uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Verified
                  </span>
                )}
              </div>
              <div className="flex gap-4">
                <input 
                  required
                  type="text" 
                  maxLength={12}
                  placeholder="12 Digit Aadhaar Number"
                  disabled={isAadhaarVerified}
                  className={`flex-1 p-4 rounded-2xl border focus:outline-none transition-all font-black tracking-[0.2em] text-center text-zinc-700 ${
                    isAadhaarVerified ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-zinc-200 focus:ring-2 focus:ring-teal-500'
                  }`}
                  value={formData.aadhaar}
                  onChange={e => setFormData({...formData, aadhaar: e.target.value.replace(/\D/g, '')})}
                />
                {!isAadhaarVerified && (
                  <button 
                    type="button"
                    onClick={handleAadhaarVerify}
                    disabled={formData.aadhaar.length !== 12 || verifying}
                    className="px-6 bg-zinc-900 text-white rounded-2xl font-bold text-xs hover:bg-zinc-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {verifying ? 'Verifying...' : 'Verify Now'}
                  </button>
                )}
              </div>
              <p className="text-[10px] text-zinc-400 font-medium italic mt-1">Aadhaar verification replaces physical document submission.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Current Qualification</label>
              <input 
                required
                type="text" 
                placeholder="e.g. B.Tech 2nd Year"
                className="w-full p-4 rounded-2xl border border-zinc-200 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all font-semibold text-zinc-700"
                value={formData.qualification}
                onChange={e => setFormData({...formData, qualification: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Annual Income</label>
              <input 
                required
                type="number" 
                placeholder="200000"
                className="w-full p-4 rounded-2xl border border-zinc-200 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all font-semibold text-zinc-700"
                value={formData.income}
                onChange={e => setFormData({...formData, income: e.target.value})}
              />
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              className={`w-full py-5 rounded-[1.5rem] font-black text-sm transition-all shadow-xl ${
                isAadhaarVerified 
                  ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-teal-100' 
                  : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
              }`}
            >
              Submit Official Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
