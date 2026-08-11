import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, BookOpen, CreditCard } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, StatRing, Badge, ProgressBar } from '../components/ui';
import { useAuthStore } from '../store/authStore';
import {
  mockStudentDashboardStats, mockAdminDashboardStats,
  mockAttendanceTrends, mockCourseAttendance,
  mockAssignments, mockAnnouncements, mockEnrollmentData, mockDeptData
} from '../lib/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const KpiCard: React.FC<{ label: string; value: string; sub?: string; color: string; icon: React.ReactNode }> = ({ label, value, sub, color, icon }) => (
  <motion.div variants={item} className="glass-card p-5">
    <div className="flex items-start justify-between mb-3">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}15`, color }}>
        {icon}
      </div>
      <Badge variant={color === '#00e5ff' ? 'cyan' : color === '#7c3aed' ? 'violet' : color === '#00ff88' ? 'green' : 'orange'}>Live</Badge>
    </div>
    <p className="font-[Space_Grotesk] text-2xl font-bold text-white mb-0.5">{value}</p>
    <p className="text-xs text-[#4a6080]">{label}</p>
    {sub && <p className="text-[11px] mt-1" style={{ color }}>{sub}</p>}
  </motion.div>
);

function StudentDashboard() {
  const stats = mockStudentDashboardStats;
  const upcoming = mockAssignments.slice(0, 2);
  const announcements = mockAnnouncements.slice(0, 3);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Attendance alert */}
      {mockCourseAttendance.some(c => c.percentage < 75) && (
        <motion.div variants={item} className="flex items-center gap-3 p-4 bg-[rgba(255,45,120,0.08)] border border-[rgba(255,45,120,0.25)] rounded-xl">
          <AlertTriangle size={16} className="text-[#ff2d78] flex-shrink-0" />
          <p className="text-sm text-[#ff2d78]">
            <strong>Attendance Alert:</strong> Computer Networks (71%) is below the 75% threshold.
          </p>
        </motion.div>
      )}

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Overall Attendance" value={`${stats.attendancePercent}%`} sub="↑ 2% this month" color="#00e5ff" icon={<TrendingUp size={18} />} />
        <KpiCard label="CGPA" value={`${stats.cgpa}`} sub="Semester 5" color="#7c3aed" icon={<BookOpen size={18} />} />
        <KpiCard label="Pending Assignments" value={`${stats.pendingAssignments}`} sub="2 due this week" color="#ff6b35" icon={<BookOpen size={18} />} />
        <KpiCard label="Fee Due" value={`₹${stats.feeDue.toLocaleString()}`} sub="Due Feb 28" color="#ff2d78" icon={<CreditCard size={18} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Attendance trend chart */}
        <motion.div variants={item} className="lg:col-span-2 glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockAttendanceTrends}>
              <defs>
                <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#4a6080', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fill: '#4a6080', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0f1525', border: '1px solid rgba(0,229,255,0.2)', borderRadius: 8, color: '#e2e8f0', fontSize: 12 }} />
              <Area type="monotone" dataKey="percentage" stroke="#00e5ff" strokeWidth={2} fill="url(#attGrad)" dot={{ fill: '#00e5ff', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Course attendance rings */}
        <motion.div variants={item} className="glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Subject Attendance</h3>
          <div className="space-y-4">
            {mockCourseAttendance.slice(0, 4).map(c => (
              <div key={c.courseCode}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-[#94a3b8] truncate max-w-[140px]">{c.courseName}</span>
                  <span className="text-xs font-semibold" style={{ color: c.percentage < 75 ? '#ff2d78' : c.percentage >= 90 ? '#00ff88' : '#00e5ff' }}>
                    {c.percentage}%
                  </span>
                </div>
                <ProgressBar value={c.percentage} color={c.percentage < 75 ? '#ff2d78' : c.percentage >= 90 ? '#00ff88' : '#00e5ff'} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Upcoming assignments */}
        <motion.div variants={item} className="glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Upcoming Assignments</h3>
          <div className="space-y-3">
            {upcoming.map(a => {
              const daysLeft = Math.ceil((new Date(a.dueDate).getTime() - Date.now()) / 86400000);
              return (
                <div key={a.id} className="flex items-start justify-between p-3 bg-[rgba(255,255,255,0.03)] rounded-xl border border-[rgba(255,255,255,0.05)]">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{a.title}</p>
                    <p className="text-xs text-[#4a6080] mt-0.5">{a.courseName}</p>
                  </div>
                  <Badge variant={daysLeft <= 3 ? 'red' : 'orange'}>{daysLeft}d left</Badge>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Announcements */}
        <motion.div variants={item} className="glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Recent Announcements</h3>
          <div className="space-y-3">
            {announcements.map(a => (
              <div key={a.id} className="flex items-start gap-3 p-3 bg-[rgba(255,255,255,0.03)] rounded-xl border border-[rgba(255,255,255,0.05)]">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${a.priority === 'high' ? 'bg-[#ff2d78]' : a.priority === 'medium' ? 'bg-[#ff6b35]' : 'bg-[#00e5ff]'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white leading-snug">{a.title}</p>
                  <p className="text-[11px] text-[#4a6080] mt-0.5">{a.authorName} · {new Date(a.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function AdminDashboard() {
  const stats = mockAdminDashboardStats;
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Total Students" value={`${stats.totalStudents?.toLocaleString()}`} color="#00e5ff" icon={<TrendingUp size={18} />} />
        <KpiCard label="Faculty Members" value={`${stats.totalFaculty}`} color="#7c3aed" icon={<BookOpen size={18} />} />
        <KpiCard label="Active Courses" value={`${stats.totalCourses}`} color="#00ff88" icon={<BookOpen size={18} />} />
        <KpiCard label="Fees Collected" value={`₹${((stats.feesCollected ?? 0) / 100000).toFixed(1)}L`} sub="This semester" color="#ff6b35" icon={<CreditCard size={18} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <motion.div variants={item} className="lg:col-span-2 glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Enrollment Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockEnrollmentData}>
              <defs>
                <linearGradient id="enrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="year" tick={{ fill: '#4a6080', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4a6080', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0f1525', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 8, color: '#e2e8f0', fontSize: 12 }} />
              <Area type="monotone" dataKey="students" stroke="#7c3aed" strokeWidth={2} fill="url(#enrGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={item} className="glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Dept. Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={mockDeptData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {mockDeptData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#0f1525', border: '1px solid rgba(0,229,255,0.2)', borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-2">
            {mockDeptData.map(d => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                <span className="text-[11px] text-[#4a6080]">{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div variants={item} className="glass-card p-5">
        <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Department-wise Attendance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { dept: 'Computer Science', pct: 86, color: '#00e5ff' },
            { dept: 'Electronics', pct: 81, color: '#7c3aed' },
            { dept: 'Mechanical', pct: 78, color: '#ff6b35' },
          ].map(d => (
            <div key={d.dept} className="flex items-center gap-4">
              <StatRing percentage={d.pct} size={64} color={d.color} />
              <div>
                <p className="text-sm font-semibold text-white">{d.dept}</p>
                <p className="text-xs text-[#4a6080]">Avg. Attendance</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function FacultyDashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="My Courses" value="4" color="#7c3aed" icon={<BookOpen size={18} />} />
        <KpiCard label="Total Students" value="186" color="#00e5ff" icon={<TrendingUp size={18} />} />
        <KpiCard label="Pending Grading" value="12" color="#ff6b35" icon={<BookOpen size={18} />} />
        <KpiCard label="Leave Requests" value="3" sub="Pending approval" color="#ff2d78" icon={<CreditCard size={18} />} />
      </div>
      <motion.div variants={item} className="glass-card p-5">
        <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">My Courses Performance</h3>
        <div className="space-y-4">
          {mockCourseAttendance.slice(0, 4).map(c => (
            <div key={c.courseCode} className="flex items-center gap-4">
              <div className="w-12 text-xs text-[#4a6080] font-mono">{c.courseCode}</div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-[#94a3b8]">{c.courseName}</span>
                  <span className="text-xs font-semibold text-[#00e5ff]">{c.percentage}% avg</span>
                </div>
                <ProgressBar value={c.percentage} color="#7c3aed" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const role = user?.role ?? 'student';
  const subtitles: Record<string, string> = {
    student: `Semester 5 · Section A · Roll No: CS2024001`,
    faculty: `Computer Science Department · ${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}`,
    admin: `System Overview · ${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}`,
  };

  return (
    <AppLayout title={`Welcome back, ${user?.name?.split(' ')[0]} 👋`} subtitle={subtitles[role]}>
      {role === 'student' && <StudentDashboard />}
      {role === 'faculty' && <FacultyDashboard />}
      {role === 'admin' && <AdminDashboard />}
    </AppLayout>
  );
}
