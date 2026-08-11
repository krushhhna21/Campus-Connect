import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, X, Clock, CalendarDays } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { useAuthStore } from '../store/authStore';
import { mockLeaveRequests } from '../lib/mockData';
import { clsx } from 'clsx';

const container = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.07}} };
const item = { hidden:{opacity:0,y:16}, show:{opacity:1,y:0} };

const statusConfig = {
  pending:  { variant:'orange' as const, icon:<Clock size={12}/>, label:'Pending' },
  approved: { variant:'green' as const,  icon:<Check size={12}/>, label:'Approved' },
  rejected: { variant:'red' as const,    icon:<X size={12}/>,     label:'Rejected' },
};

export default function LeavePage() {
  const { user } = useAuthStore();
  const [requests, setRequests] = useState(mockLeaveRequests);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ reason:'', fromDate:'', toDate:'' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq = {
      id: `l${Date.now()}`,
      studentId: user!.id,
      reason: form.reason,
      fromDate: form.fromDate,
      toDate: form.toDate,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };
    setRequests(r => [newReq, ...r]);
    setForm({ reason:'', fromDate:'', toDate:'' });
    setShowForm(false);
  };

  const handleAction = (id: string, status: 'approved' | 'rejected') => {
    setRequests(r => r.map(req => req.id === id ? { ...req, status, approverName: user?.name, approverId: user?.id } : req));
  };

  return (
    <AppLayout title="Leave Management" subtitle="Apply and track leave requests">
      <SectionHeader title="Leave Requests" subtitle="Manage leave applications and approvals"
        action={user?.role === 'student' && (
          <button className="btn-primary text-sm" onClick={() => setShowForm(s => !s)}>
            <Plus size={14} /> Apply for Leave
          </button>
        )} />

      {/* Apply form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
            className="overflow-hidden mb-5">
            <form onSubmit={handleSubmit} className="glass-card p-5 space-y-4">
              <h3 className="font-[Space_Grotesk] font-semibold text-white">New Leave Application</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#4a6080] mb-1.5 block">From Date</label>
                  <input type="date" required value={form.fromDate} onChange={e => setForm(f => ({...f,fromDate:e.target.value}))}
                    className="input-glass" style={{ colorScheme:'dark' }} />
                </div>
                <div>
                  <label className="text-xs text-[#4a6080] mb-1.5 block">To Date</label>
                  <input type="date" required value={form.toDate} onChange={e => setForm(f => ({...f,toDate:e.target.value}))}
                    className="input-glass" style={{ colorScheme:'dark' }} />
                </div>
              </div>
              <div>
                <label className="text-xs text-[#4a6080] mb-1.5 block">Reason for Leave</label>
                <textarea required rows={3} value={form.reason} onChange={e => setForm(f => ({...f,reason:e.target.value}))}
                  className="input-glass resize-none" placeholder="Describe your reason for leave..." />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary text-sm">Submit Application</button>
                <button type="button" className="btn-ghost text-sm" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
        {requests.map(req => {
          const sc = statusConfig[req.status];
          const days = Math.ceil((new Date(req.toDate).getTime() - new Date(req.fromDate).getTime()) / 86400000) + 1;
          return (
            <motion.div key={req.id} variants={item}
              className={clsx('glass-card p-5', req.status === 'approved' && 'border-[rgba(0,255,136,0.15)]', req.status === 'rejected' && 'border-[rgba(255,45,120,0.12)]')}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[rgba(0,229,255,0.08)] text-[#00e5ff] flex items-center justify-center flex-shrink-0">
                    <CalendarDays size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={sc.variant}>{sc.icon} {sc.label}</Badge>
                      <span className="text-[11px] text-[#4a6080]">{days} day{days > 1 ? 's' : ''}</span>
                    </div>
                    <p className="text-sm font-semibold text-white mb-0.5">{req.reason}</p>
                    <p className="text-xs text-[#4a6080]">
                      {new Date(req.fromDate).toLocaleDateString('en-IN',{day:'numeric',month:'short'})} – {new Date(req.toDate).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
                    </p>
                    {req.approverName && (
                      <p className="text-xs mt-1" style={{ color: req.status === 'approved' ? '#00ff88' : '#ff2d78' }}>
                        {req.status === 'approved' ? '✓ Approved' : '✗ Rejected'} by {req.approverName}
                        {req.comment && ` · "${req.comment}"`}
                      </p>
                    )}
                    <p className="text-[11px] text-[#263352] mt-0.5">
                      Applied: {new Date(req.createdAt).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}
                    </p>
                  </div>
                </div>

                {/* Faculty/Admin action buttons */}
                {(user?.role === 'faculty' || user?.role === 'admin') && req.status === 'pending' && (
                  <div className="flex gap-2">
                    <button onClick={() => handleAction(req.id, 'approved')}
                      className="btn-primary text-sm bg-gradient-to-r from-[#00ff88] to-[#00cc66] text-[#0a0e17]">
                      <Check size={13} /> Approve
                    </button>
                    <button onClick={() => handleAction(req.id, 'rejected')} className="btn-danger text-sm">
                      <X size={13} /> Reject
                    </button>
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
