
import React, { useState, useEffect } from 'react';
import { Scholarship, User, ApplicationStatus } from '../types';
import { checkEligibilityWithAI } from '../services/geminiService';

interface ScholarshipRowProps {
  scholarship: Scholarship;
  user: User;
  hasApplied: boolean;
  appliedStatus?: ApplicationStatus;
  onApply: (id: string) => void;
  onViewDetails: (scholarship: Scholarship) => void;
}

const ScholarshipRow: React.FC<ScholarshipRowProps> = ({ 
  scholarship, user, hasApplied, appliedStatus, onApply, onViewDetails 
}) => {
  const [eligibility, setEligibility] = useState<{ isEligible: boolean; reasoning: string; loading: boolean }>({
    isEligible: false,
    reasoning: '',
    loading: true
  });

  useEffect(() => {
    const fetchEligibility = async () => {
      const profileText = `GPA: ${user.profileData?.gpa}, Income: ${user.profileData?.income}, Dept: ${user.profileData?.department}`;
      const result = await checkEligibilityWithAI(profileText, scholarship.eligibility);
      setEligibility({
        isEligible: result.isEligible,
        reasoning: result.reasoning,
        loading: false
      });
    };
    fetchEligibility();
  }, [scholarship.eligibility, user.profileData]);

  return (
    <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center gap-6 group">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="px-3 py-1 bg-teal-50 text-teal-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-teal-100">
            {scholarship.category}
          </span>
          <h3 className="text-lg font-bold text-zinc-800">{scholarship.name}</h3>
        </div>
        <p className="text-zinc-500 text-sm line-clamp-1">{scholarship.description}</p>
        
        <div className="mt-4 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-zinc-400 uppercase">Amount:</span>
            <span className="text-sm font-bold text-teal-600">₹{scholarship.amount.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-zinc-400 uppercase">Deadline:</span>
            <span className="text-sm font-medium text-zinc-600">{scholarship.deadline}</span>
          </div>
        </div>
      </div>

      <div className="md:w-64">
        {eligibility.loading ? (
          <div className="animate-pulse bg-zinc-100 h-10 w-full rounded-xl"></div>
        ) : (
          <div className={`p-3 rounded-xl border flex items-start gap-2 ${
            eligibility.isEligible ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'
          }`}>
            <span className="mt-0.5">{eligibility.isEligible ? '✅' : '❌'}</span>
            <div>
              <p className="text-xs font-bold uppercase tracking-tight">
                {eligibility.isEligible ? 'Eligible' : 'Not Eligible'}
              </p>
              <p className="text-[10px] leading-tight mt-0.5 line-clamp-2">{eligibility.reasoning}</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={() => onViewDetails(scholarship)}
          className="px-4 py-2.5 bg-zinc-100 text-zinc-700 rounded-xl text-xs font-bold hover:bg-zinc-200 transition-colors"
        >
          View Details
        </button>
        <button
          disabled={hasApplied || (!eligibility.loading && !eligibility.isEligible)}
          onClick={() => onApply(scholarship.id)}
          className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
            hasApplied 
              ? 'bg-blue-50 text-blue-600 border border-blue-100' 
              : (!eligibility.loading && !eligibility.isEligible)
                ? 'bg-zinc-50 text-zinc-400 cursor-not-allowed opacity-50'
                : 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-100'
          }`}
        >
          {hasApplied ? `Status: ${appliedStatus?.replace('_', ' ')}` : 'Apply Now'}
        </button>
      </div>
    </div>
  );
};

export default ScholarshipRow;
