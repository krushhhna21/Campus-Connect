import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { useAuthStore } from '../store/authStore';
import { mockAnnouncements } from '../lib/mockData';
import { clsx } from 'clsx';

const container = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.07}} };
const item = { hidden:{opacity:0,y:16}, show:{opacity:1,y:0} };

const priorityVariant = { high:'red', medium:'orange', low:'cyan' } as const;
const priorityLabel = { high:'🔴 High', medium:'🟠 Medium', low:'🔵 Low' };

export default function AnnouncementsPage() {
  const { user } = useAuthStore();
  const [expanded, setExpanded] = useState<string | null>(mockAnnouncements[0].id);
  const [showForm, setShowForm] = useState(false);

  return (
    <AppLayout title="Announcements" subtitle="Campus-wide and department notices">
      <SectionHeader title="Announcements" subtitle="Stay updated with the latest campus notices"
        action={(user?.role === 'admin' || user?.role === 'faculty') && (
          <button className="btn-primary text-sm" onClick={() => setShowForm(s => !s)}>
            <Plus size={14} /> New Announcement
          </button>
        )} />

      {/* New announcement form */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
            className="glass-card p-5 mb-5 overflow-hidden">
            <h3 className="font-[Space_Grotesk] font-semibold text-white mb-4">Post New Announcement</h3>
            <div className="space-y-3">
              <input className="input-glass" placeholder="Announcement title..." />
              <textarea className="input-glass resize-none" rows={3} placeholder="Write your announcement here..." />
              <div className="flex gap-3 flex-wrap">
                <select className="input-glass w-auto">
                  <option style={{background:'#0f1525'}}>Target: All</option>
                  <option style={{background:'#0f1525'}}>Students Only</option>
                  <option style={{background:'#0f1525'}}>Faculty Only</option>
                </select>
                <select className="input-glass w-auto">
                  <option style={{background:'#0f1525'}}>Priority: Medium</option>
                  <option style={{background:'#0f1525'}}>High</option>
                  <option style={{background:'#0f1525'}}>Low</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary text-sm">Post Announcement</button>
                <button className="btn-ghost text-sm" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
        {mockAnnouncements.map(a => (
          <motion.div key={a.id} variants={item} className="glass-card overflow-hidden">
            <button onClick={() => setExpanded(e => e === a.id ? null : a.id)}
              className="w-full p-5 flex items-start justify-between gap-4 text-left hover:bg-[rgba(255,255,255,0.02)] transition-colors">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className={clsx('w-2 h-2 rounded-full mt-2 flex-shrink-0',
                  a.priority === 'high' ? 'bg-[#ff2d78]' : a.priority === 'medium' ? 'bg-[#ff6b35]' : 'bg-[#00e5ff]')} />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-[Space_Grotesk] font-semibold text-white">{a.title}</h3>
                    <Badge variant={priorityVariant[a.priority ?? 'low']}>{priorityLabel[a.priority ?? 'low']}</Badge>
                    {a.targetRole && a.targetRole !== 'all' && (
                      <Badge variant="violet">{a.targetRole}</Badge>
                    )}
                  </div>
                  <p className="text-xs text-[#4a6080]">
                    By {a.authorName} · {new Date(a.createdAt).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}
                  </p>
                </div>
              </div>
              <span className="text-[#4a6080] flex-shrink-0">
                {expanded === a.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>
            <AnimatePresence>
              {expanded === a.id && (
                <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}
                  className="overflow-hidden">
                  <div className="px-5 pb-5 border-t border-[rgba(255,255,255,0.04)]">
                    <p className="text-sm text-[#94a3b8] mt-4 leading-relaxed">{a.body}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </AppLayout>
  );
}
