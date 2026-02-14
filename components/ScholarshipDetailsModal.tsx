
import React from 'react';
import { Scholarship } from '../types';

interface ScholarshipDetailsModalProps {
  scholarship: Scholarship;
  onClose: () => void;
}

const ScholarshipDetailsModal: React.FC<ScholarshipDetailsModalProps> = ({ scholarship, onClose }) => {
  return (
    <div className="fixed inset-0 bg-zinc-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl animate-scaleIn overflow-hidden">
        <div className="p-8 bg-teal-600 text-white flex justify-between items-start">
          <div>
            <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest">
              {scholarship.category}
            </span>
            <h2 className="text-2xl font-black mt-3 leading-tight">{scholarship.name}</h2>
          </div>
          <button onClick={onClose} className="text-3xl font-light hover:rotate-90 transition-transform">
            &times;
          </button>
        </div>
        
        <div className="p-8 space-y-6">
          <div>
            <h4 className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em] mb-3">Scholarship Overview</h4>
            <p className="text-zinc-600 leading-relaxed text-sm">{scholarship.description}</p>
          </div>

          {/* Financial Benefit Section */}
          <div className="bg-green-50 p-6 rounded-3xl border border-green-100 flex items-center justify-between shadow-sm">
             <div>
                <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Total Financial Benefit</p>
                <p className="text-3xl font-black text-zinc-900">₹{scholarship.amount.toLocaleString()}</p>
                <p className="text-xs font-bold text-zinc-400 mt-1">Granted Per Academic Year</p>
             </div>
             <div className="text-4xl bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm">💰</div>
          </div>

          {/* Eligibility Criteria Section */}
          <div className="p-6 border-2 border-teal-50 rounded-3xl bg-teal-50/20">
            <h4 className="text-xs font-black text-teal-400 uppercase tracking-[0.2em] mb-4">Eligibility Criteria</h4>
            <div className="flex items-start gap-3">
               <span className="mt-1 text-lg">🎯</span>
               <p className="text-sm font-bold text-zinc-700 leading-relaxed">
                 {scholarship.eligibility}
               </p>
            </div>
            
            <div className="mt-5 pt-4 border-t border-teal-100 flex justify-between items-center">
               <span className="text-xs font-bold text-zinc-400 uppercase">Application Deadline</span>
               <div className="flex items-center gap-2 text-sm font-black text-red-500 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-red-50">
                 <span>📅</span>
                 {scholarship.deadline}
               </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipDetailsModal;
