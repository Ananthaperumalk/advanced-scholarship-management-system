
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Application, ApplicationStatus, Scholarship, User } from '../types';

interface AdminDashboardProps {
  applications: Application[];
  scholarships: Scholarship[];
  adminUser: User;
  users: User[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ applications, scholarships, adminUser, users }) => {
  const stats = [
    { label: 'Total Applications', value: applications.length, color: 'bg-blue-500', icon: '📝' },
    { label: 'Pending Review', value: applications.filter(a => a.status === ApplicationStatus.SUBMITTED).length, color: 'bg-yellow-500', icon: '⏳' },
    { label: 'Approved', value: applications.filter(a => a.status === ApplicationStatus.APPROVED).length, color: 'bg-teal-500', icon: '✅' },
    { label: 'Total Funding', value: '₹' + scholarships.reduce((acc, s) => acc + s.amount, 0).toLocaleString(), color: 'bg-purple-500', icon: '💰' },
  ];

  const statusData = [
    { name: 'Submitted', value: applications.filter(a => a.status === ApplicationStatus.SUBMITTED).length },
    { name: 'Verified', value: applications.filter(a => a.status === ApplicationStatus.VERIFIED).length },
    { name: 'Approved', value: applications.filter(a => a.status === ApplicationStatus.APPROVED).length },
    { name: 'Rejected', value: applications.filter(a => a.status === ApplicationStatus.REJECTED).length },
  ];

  const COLORS = ['#3b82f6', '#f59e0b', '#0d9488', '#ef4444'];

  const categoryData = scholarships.map(s => ({
    name: s.name.substring(0, 15) + '...',
    applications: applications.filter(a => a.scholarshipId === s.id).length
  }));

  return (
    <div className="p-6 space-y-8 animate-fadeIn">
      {/* Personalized Welcome Header */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-zinc-100 flex items-center justify-between mb-8 overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-black text-zinc-900 tracking-tight">Welcome back, {adminUser.name}</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="bg-teal-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
              Admin ID: {adminUser.id}
            </span>
            <span className="text-zinc-400 text-sm font-medium italic">Authorized System Access</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-zinc-100 p-6 transition-transform hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-4">
              <span className={`p-3 rounded-lg ${stat.color} text-white text-xl`}>{stat.icon}</span>
              <span className="text-2xl font-bold text-zinc-800">{stat.value}</span>
            </div>
            <p className="text-zinc-500 font-medium text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
          <h3 className="text-lg font-bold text-zinc-800 mb-6">Application Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
          <h3 className="text-lg font-bold text-zinc-800 mb-6">Popularity per Scholarship</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="applications" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-zinc-800">Recent Applications</h3>
          <button className="text-teal-600 hover:text-teal-800 font-medium text-sm transition-colors">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="pb-4 font-semibold text-zinc-600 text-sm">ID</th>
                <th className="pb-4 font-semibold text-zinc-600 text-sm">Student</th>
                <th className="pb-4 font-semibold text-zinc-600 text-sm">Scholarship</th>
                <th className="pb-4 font-semibold text-zinc-600 text-sm">Date</th>
                <th className="pb-4 font-semibold text-zinc-600 text-sm">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {applications.slice(0, 5).map(app => {
                const student = users.find(u => u.id === app.userId);
                return (
                  <tr key={app.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="py-4 text-sm text-zinc-600">#{app.id}</td>
                    <td className="py-4 text-sm font-medium text-zinc-800">
                      <div className="flex flex-col">
                        <span>{student?.name || 'Unknown Student'}</span>
                        <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wide">
                          {student?.enrollmentNumber || student?.id}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-zinc-600">{scholarships.find(s => s.id === app.scholarshipId)?.name}</td>
                    <td className="py-4 text-sm text-zinc-500">{app.appliedDate}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        app.status === ApplicationStatus.APPROVED ? 'bg-teal-100 text-teal-700' :
                        app.status === ApplicationStatus.REJECTED ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
