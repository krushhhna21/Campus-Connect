import React from 'react';
import { motion } from 'framer-motion';
import { Download, Award } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader, StatRing } from '../components/ui';
import { mockGrades } from '../lib/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

const gradeColor: Record<string, string> = {
  'O': '#00ff88', 'A+': '#00e5ff', 'A': '#00e5ff',
  'B+': '#7c3aed', 'B': '#9d6bff', 'C': '#ff6b35', 'F': '#ff2d78'
};

const cgpa = +(mockGrades.reduce((s, g) => s + g.gradePoints * g.credits, 0) /
  mockGrades.reduce((s, g) => s + g.credits, 0)).toFixed(2);

export default function GradesPage() {
  const chartData = mockGrades.map(g => ({ name: g.courseCode, marks: g.marks, max: g.maxMarks }));

  return (
    <AppLayout title="Grades & Results" subtitle="Academic performance overview">
      <SectionHeader title="Grades" subtitle="Semester-wise grade book and CGPA calculator"
        action={<button className="btn-ghost text-sm"><Download size={14} /> Export Transcript</button>} />

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        {/* CGPA summary */}
        <motion.div variants={item} className="glass-card p-6">
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-5">
              <StatRing percentage={(cgpa / 10) * 100} size={90} color="#00e5ff" value={`${cgpa}`} label="CGPA" />
              <div>
                <p className="text-[#4a6080] text-sm mb-1">Current CGPA</p>
                <p className="font-[Space_Grotesk] text-4xl font-bold gradient-text-cyan">{cgpa}</p>
                <p className="text-xs text-[#4a6080] mt-1">Semester 4 · {mockGrades.reduce((s,g) => s+g.credits,0)} Credits Completed</p>
              </div>
            </div>
            <div className="flex gap-4 flex-wrap">
              {[
                { label: 'Highest', value: Math.max(...mockGrades.map(g => g.gradePoints)), suffix: 'pts' },
                { label: 'Credits', value: mockGrades.reduce((s,g) => s+g.credits,0), suffix: '' },
                { label: 'Subjects', value: mockGrades.length, suffix: '' },
              ].map(s => (
                <div key={s.label} className="text-center px-4 py-3 bg-[rgba(255,255,255,0.04)] rounded-xl">
                  <p className="font-[Space_Grotesk] text-xl font-bold text-white">{s.value}{s.suffix}</p>
                  <p className="text-xs text-[#4a6080]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Grade table */}
          <motion.div variants={item} className="glass-card p-5">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4 flex items-center gap-2">
              <Award size={16} className="text-[#00e5ff]" /> Subject-wise Grades
            </h3>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr><th>Course</th><th>Marks</th><th>Grade</th><th>Points</th></tr>
                </thead>
                <tbody>
                  {mockGrades.map(g => (
                    <tr key={g.courseId}>
                      <td>
                        <p className="text-sm font-semibold text-white">{g.courseCode}</p>
                        <p className="text-[11px] text-[#4a6080]">{g.courseName}</p>
                      </td>
                      <td>
                        <span className="text-sm font-semibold text-white">{g.marks}</span>
                        <span className="text-[11px] text-[#4a6080]">/{g.maxMarks}</span>
                      </td>
                      <td>
                        <Badge variant={g.grade === 'O' || g.grade === 'A+' ? 'green' : g.grade.startsWith('A') ? 'cyan' : g.grade.startsWith('B') ? 'violet' : 'orange'}>
                          {g.grade}
                        </Badge>
                      </td>
                      <td className="font-semibold" style={{ color: gradeColor[g.grade] ?? '#94a3b8' }}>
                        {g.gradePoints}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Marks chart */}
          <motion.div variants={item} className="glass-card p-5">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Marks Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#4a6080', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0,100]} tick={{ fill: '#4a6080', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0f1525', border: '1px solid rgba(0,229,255,0.2)', borderRadius: 8, color: '#e2e8f0', fontSize: 12 }} />
                <Bar dataKey="marks" fill="#00e5ff" radius={[4,4,0,0]} fillOpacity={0.85} name="Marks" />
                <Bar dataKey="max" fill="rgba(255,255,255,0.06)" radius={[4,4,0,0]} name="Max" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </motion.div>
    </AppLayout>
  );
}
