import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Upload, Check, FileText } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { useAuthStore } from '../store/authStore';
import { mockAssignments } from '../lib/mockData';
import { clsx } from 'clsx';
import { formatDistanceToNow, isPast } from 'date-fns';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

export default function AssignmentsPage() {
  const { user } = useAuthStore();
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [uploading, setUploading] = useState<string | null>(null);

  const handleSubmit = async (id: string) => {
    setUploading(id);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(s => ({ ...s, [id]: true }));
    setUploading(null);
  };

  return (
    <AppLayout title="Assignments" subtitle="Manage assignment submissions and deadlines">
      <SectionHeader
        title="Assignments"
        subtitle={user?.role === 'student' ? 'View and submit your assignments' : 'Manage and grade student assignments'}
        action={user?.role !== 'student' && (
          <button className="btn-primary text-sm">
            <Upload size={14} /> New Assignment
          </button>
        )}
      />

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
        {mockAssignments.map(a => {
          const overdue = isPast(new Date(a.dueDate));
          const daysLeft = Math.ceil((new Date(a.dueDate).getTime() - Date.now()) / 86400000);
          const isSubmitted = submitted[a.id];
          const isUploading = uploading === a.id;

          return (
            <motion.div key={a.id} variants={item} className={clsx('glass-card p-5 transition-all', isSubmitted && 'border-[rgba(0,255,136,0.2)]')}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                    isSubmitted ? 'bg-[rgba(0,255,136,0.15)] text-[#00ff88]' : overdue ? 'bg-[rgba(255,45,120,0.15)] text-[#ff2d78]' : 'bg-[rgba(0,229,255,0.12)] text-[#00e5ff]'
                  )}>
                    {isSubmitted ? <Check size={18} /> : <FileText size={18} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-[Space_Grotesk] font-semibold text-white">{a.title}</h3>
                      {isSubmitted && <Badge variant="green">Submitted</Badge>}
                      {overdue && !isSubmitted && <Badge variant="red">Overdue</Badge>}
                    </div>
                    <p className="text-sm text-[#4a6080] mb-2">{a.courseName}</p>
                    <p className="text-sm text-[#94a3b8] leading-relaxed">{a.description}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#4a6080]">
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        Due: {new Date(a.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {!overdue && ` · ${daysLeft}d left`}
                        {overdue && ` · ${formatDistanceToNow(new Date(a.dueDate))} ago`}
                      </span>
                      <span>Max Marks: {a.maxMarks}</span>
                    </div>
                  </div>
                </div>

                {user?.role === 'student' && (
                  <div className="flex flex-col items-end gap-2">
                    {!isSubmitted ? (
                      <button
                        onClick={() => handleSubmit(a.id)}
                        disabled={!!isUploading}
                        className={clsx('btn-primary text-sm', overdue && 'opacity-80')}
                      >
                        {isUploading ? (
                          <><span className="w-3 h-3 border-2 border-[#0a0e17] border-t-transparent rounded-full animate-spin" /> Uploading...</>
                        ) : (
                          <><Upload size={13} /> Submit</>
                        )}
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 text-[#00ff88] text-sm">
                        <Check size={14} /> Submitted
                      </div>
                    )}
                  </div>
                )}

                {user?.role !== 'student' && (
                  <div className="flex gap-2">
                    <button className="btn-ghost text-sm">View Submissions</button>
                    <button className="btn-ghost text-sm">Edit</button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </AppLayout>
  );
}
