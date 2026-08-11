import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Clock, Search, Filter } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Card, Badge, StatRing, SectionHeader, ProgressBar } from '../components/ui';
import { useAuthStore } from '../store/authStore';
import { mockCourseAttendance, mockStudents, mockCourses, mockAttendance } from '../lib/mockData';
import { clsx } from 'clsx';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

function StudentAttendance() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Summary rings */}
      <motion.div variants={item} className="glass-card p-6">
        <h3 className="font-[Space_Grotesk] font-semibold text-white mb-5">Overall Attendance Summary</h3>
        <div className="flex flex-wrap gap-6 justify-around">
          {mockCourseAttendance.map(c => (
            <div key={c.courseCode} className="flex flex-col items-center gap-2">
              <StatRing
                percentage={c.percentage}
                size={72}
                color={c.percentage < 75 ? '#ff2d78' : c.percentage >= 90 ? '#00ff88' : '#00e5ff'}
                label={c.courseCode}
              />
              {c.percentage < 75 && (
                <span className="badge badge-red text-[9px]">Low!</span>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Course-wise detail */}
      <motion.div variants={item} className="glass-card p-5">
        <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Course-wise Breakdown</h3>
        <div className="space-y-3">
          {mockCourseAttendance.map(c => (
            <div key={c.courseCode} className="p-4 bg-[rgba(255,255,255,0.03)] rounded-xl border border-[rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-semibold text-white">{c.courseName}</p>
                  <p className="text-[11px] text-[#4a6080]">{c.courseCode} · {c.present}/{c.total} classes attended</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={c.percentage < 75 ? 'red' : c.percentage >= 90 ? 'green' : 'cyan'}>
                    {c.percentage}%
                  </Badge>
                  {c.percentage < 75 && (
                    <Badge variant="red">⚠ Low</Badge>
                  )}
                </div>
              </div>
              <ProgressBar value={c.percentage} color={c.percentage < 75 ? '#ff2d78' : c.percentage >= 90 ? '#00ff88' : '#00e5ff'} />
              {c.percentage < 75 && (
                <p className="text-[11px] text-[#ff2d78] mt-1.5">
                  Need {Math.ceil((0.75 * c.total - c.present) / 0.25)} more classes to reach 75%
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent records */}
      <motion.div variants={item} className="glass-card p-5">
        <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Recent Records</h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockAttendance.map(a => (
                <tr key={a.id}>
                  <td className="font-mono text-xs">{new Date(a.date).toLocaleDateString('en-IN')}</td>
                  <td className="text-sm">{a.courseName}</td>
                  <td>
                    <span className={clsx('badge text-[10px]', a.status === 'present' ? 'att-present' : a.status === 'absent' ? 'att-absent' : 'att-late')}>
                      {a.status === 'present' ? '✓ Present' : a.status === 'absent' ? '✗ Absent' : '⏰ Late'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FacultyAttendance() {
  const [selectedCourse, setSelectedCourse] = useState(mockCourses[0].id);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
  const [saved, setSaved] = useState(false);

  const handleMark = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceMap(m => ({ ...m, [studentId]: status }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
      <motion.div variants={item} className="glass-card p-5">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-5">
          <div>
            <h3 className="font-[Space_Grotesk] font-semibold text-white">Mark Attendance</h3>
            <p className="text-xs text-[#4a6080]">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-3">
            <select id="course-select" value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)}
              className="input-glass text-sm py-2 w-auto">
              {mockCourses.slice(0, 4).map(c => (
                <option key={c.id} value={c.id} style={{ background: '#0f1525' }}>{c.code} – {c.name}</option>
              ))}
            </select>
            <button onClick={handleSave} className={clsx('btn-primary text-sm', saved && 'opacity-75')}>
              {saved ? '✓ Saved!' : 'Save'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {mockStudents.map(s => {
            const status = attendanceMap[s.id];
            return (
              <div key={s.id} className="flex items-center gap-4 p-3 bg-[rgba(255,255,255,0.03)] rounded-xl border border-[rgba(255,255,255,0.05)] hover:border-[rgba(0,229,255,0.1)] transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center text-xs font-bold text-[#0a0e17] flex-shrink-0">
                  {s.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{s.name}</p>
                  <p className="text-xs text-[#4a6080]">{s.rollNo} · Sem {s.semester}</p>
                </div>
                <div className="flex items-center gap-2">
                  {(['present', 'absent', 'late'] as const).map(st => (
                    <button key={st} onClick={() => handleMark(s.id, st)}
                      className={clsx('w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all border',
                        status === st
                          ? st === 'present' ? 'bg-[rgba(0,255,136,0.2)] border-[#00ff88] text-[#00ff88]'
                          : st === 'absent' ? 'bg-[rgba(255,45,120,0.2)] border-[#ff2d78] text-[#ff2d78]'
                          : 'bg-[rgba(255,107,53,0.2)] border-[#ff6b35] text-[#ff6b35]'
                          : 'border-[rgba(255,255,255,0.08)] text-[#4a6080] hover:border-[rgba(255,255,255,0.2)]'
                      )}>
                      {st === 'present' ? <Check size={12} /> : st === 'absent' ? <X size={12} /> : <Clock size={12} />}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AttendancePage() {
  const { user } = useAuthStore();
  return (
    <AppLayout title="Attendance" subtitle="Track and manage attendance records">
      <SectionHeader title="Attendance" subtitle={user?.role === 'faculty' ? 'Mark daily attendance for your classes' : 'Your attendance overview across all subjects'} />
      {user?.role === 'faculty' || user?.role === 'admin' ? <FacultyAttendance /> : <StudentAttendance />}
    </AppLayout>
  );
}
