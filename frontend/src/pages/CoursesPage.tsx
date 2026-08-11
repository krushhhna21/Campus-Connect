import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Users } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { mockCourses } from '../lib/mockData';
import { useAuthStore } from '../store/authStore';

const container = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.07}} };
const item = { hidden:{opacity:0,y:16}, show:{opacity:1,y:0} };

const schedule = [
  { time:'09:00', course:'Data Structures & Algorithms', room:'Room 301', day:'Mon/Wed/Fri' },
  { time:'11:00', course:'Database Management Systems',   room:'Room 204', day:'Tue/Thu' },
  { time:'13:00', course:'Operating Systems',             room:'Room 105', day:'Mon/Wed' },
  { time:'14:00', course:'Computer Networks',             room:'Lab 3',    day:'Tue/Thu' },
  { time:'15:00', course:'Discrete Mathematics',          room:'Room 301', day:'Mon/Fri' },
];

export default function CoursesPage() {
  const { user } = useAuthStore();
  return (
    <AppLayout title="Courses & Timetable" subtitle="Enrolled subjects and class schedule">
      <SectionHeader title="Courses & Timetable" subtitle="Your enrolled courses and weekly schedule" />

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
        {/* Courses grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockCourses.map(c => (
            <motion.div key={c.id} variants={item} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[rgba(0,229,255,0.1)] text-[#00e5ff] flex items-center justify-center">
                  <BookOpen size={18} />
                </div>
                <Badge variant="cyan">{c.credits} Cr</Badge>
              </div>
              <h3 className="font-[Space_Grotesk] font-semibold text-white mb-1 leading-snug">{c.name}</h3>
              <p className="text-xs text-[#4a6080] mb-3 font-mono">{c.code}</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-[#94a3b8]">
                  <Users size={11} className="text-[#4a6080]" />
                  {c.facultyName}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#4a6080]">
                  <Clock size={11} />
                  {c.department}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timetable */}
        <motion.div variants={item} className="glass-card p-5">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Weekly Timetable</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr><th>Time</th><th>Course</th><th>Room</th><th>Days</th></tr>
              </thead>
              <tbody>
                {schedule.map((s, i) => (
                  <tr key={i}>
                    <td className="font-mono text-[#00e5ff] text-sm">{s.time}</td>
                    <td className="font-semibold text-white text-sm">{s.course}</td>
                    <td><Badge variant="violet">{s.room}</Badge></td>
                    <td className="text-sm text-[#4a6080]">{s.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </AppLayout>
  );
}
