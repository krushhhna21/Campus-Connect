import React from 'react';
import { motion } from 'framer-motion';
import { AppLayout } from '../components/layout/AppLayout';
import { SectionHeader, StatRing } from '../components/ui';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import { mockEnrollmentData, mockDeptData, mockCourseAttendance, mockAttendanceTrends } from '../lib/mockData';

const container = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.1}} };
const item = { hidden:{opacity:0,y:16}, show:{opacity:1,y:0} };
const tt = { contentStyle:{ background:'#0f1525', border:'1px solid rgba(0,229,255,0.2)', borderRadius:8, color:'#e2e8f0', fontSize:12 } };

const feeData = [
  { month: 'Aug', collected:1200000, pending:400000 },
  { month: 'Sep', collected:1350000, pending:280000 },
  { month: 'Oct', collected:1100000, pending:350000 },
  { month: 'Nov', collected:980000,  pending:420000 },
  { month: 'Dec', collected:560000,  pending:200000 },
  { month: 'Jan', collected:430000,  pending:180000 },
];

export default function AdminAnalyticsPage() {
  return (
    <AppLayout title="Analytics" subtitle="System-wide academic and financial analytics">
      <SectionHeader title="Analytics Dashboard" subtitle="Real-time insights across the institution" />

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
        {/* Dept attendance rings */}
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-5">Department Attendance Overview</h3>
          <div className="flex flex-wrap gap-8 justify-around">
            {[
              {dept:'Computer Science', pct:86, color:'#00e5ff'},
              {dept:'Electronics',      pct:81, color:'#7c3aed'},
              {dept:'Mechanical',       pct:78, color:'#ff6b35'},
              {dept:'Civil',            pct:74, color:'#ff2d78'},
              {dept:'IT',               pct:89, color:'#00ff88'},
            ].map(d => (
              <div key={d.dept} className="flex flex-col items-center gap-2">
                <StatRing percentage={d.pct} size={80} color={d.color} label={d.dept} />
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Enrollment trend */}
          <motion.div variants={item} className="glass-card p-5">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Enrollment Trend (2020–2024)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockEnrollmentData}>
                <defs>
                  <linearGradient id="enrGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="year" tick={{fill:'#4a6080',fontSize:11}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill:'#4a6080',fontSize:11}} axisLine={false} tickLine={false} />
                <Tooltip {...tt} />
                <Area type="monotone" dataKey="students" stroke="#7c3aed" strokeWidth={2} fill="url(#enrGrad2)" name="Students" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Dept distribution pie */}
          <motion.div variants={item} className="glass-card p-5">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Department Strength</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={mockDeptData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {mockDeptData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip {...tt} />
                <Legend formatter={(v) => <span style={{color:'#94a3b8',fontSize:11}}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Fee collection */}
          <motion.div variants={item} className="glass-card p-5">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Fee Collection (₹ in lakhs)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={feeData.map(f => ({...f, collected: f.collected/100000, pending: f.pending/100000}))}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{fill:'#4a6080',fontSize:11}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill:'#4a6080',fontSize:11}} axisLine={false} tickLine={false} />
                <Tooltip {...tt} />
                <Bar dataKey="collected" fill="#00e5ff" radius={[4,4,0,0]} fillOpacity={0.85} name="Collected (L)" />
                <Bar dataKey="pending"   fill="#ff2d78" radius={[4,4,0,0]} fillOpacity={0.6}  name="Pending (L)" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Attendance monthly */}
          <motion.div variants={item} className="glass-card p-5">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Overall Attendance Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockAttendanceTrends}>
                <defs>
                  <linearGradient id="attGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{fill:'#4a6080',fontSize:11}} axisLine={false} tickLine={false} />
                <YAxis domain={[60,100]} tick={{fill:'#4a6080',fontSize:11}} axisLine={false} tickLine={false} />
                <Tooltip {...tt} />
                <Area type="monotone" dataKey="percentage" stroke="#00e5ff" strokeWidth={2} fill="url(#attGrad2)" name="Attendance %" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </motion.div>
    </AppLayout>
  );
}
