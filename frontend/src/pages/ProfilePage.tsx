import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Save, Mail, Building, Hash, Calendar } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { useAuthStore } from '../store/authStore';
import { mockStudents } from '../lib/mockData';
import type { Role } from '../types';

const roleColors: Record<Role, string> = { student:'#00e5ff', faculty:'#7c3aed', admin:'#00ff88' };

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore();
  const role = user?.role ?? 'student';
  const studentInfo = mockStudents.find(s => s.id === user?.id);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name ?? '', department: user?.department ?? '' });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateUser(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout title="Profile" subtitle="Manage your personal information">
      <SectionHeader title="My Profile" subtitle="View and edit your account details"
        action={!editing ? (
          <button className="btn-ghost text-sm" onClick={() => setEditing(true)}>Edit Profile</button>
        ) : (
          <div className="flex gap-2">
            <button className="btn-primary text-sm" onClick={handleSave}><Save size={13}/> Save</button>
            <button className="btn-ghost text-sm" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        )} />

      {saved && (
        <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0}}
          className="mb-4 p-3 bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)] rounded-xl text-sm text-[#00ff88]">
          ✓ Profile updated successfully!
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Profile card */}
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} className="glass-card p-6 text-center">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold text-[#0a0e17]"
              style={{ background: `linear-gradient(135deg, ${roleColors[role]}, #7c3aed)` }}>
              {user?.name?.charAt(0)}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#151c30] border border-[rgba(0,229,255,0.3)] flex items-center justify-center text-[#00e5ff] hover:bg-[rgba(0,229,255,0.1)] transition-colors">
              <Camera size={14} />
            </button>
          </div>
          <h2 className="font-[Space_Grotesk] text-xl font-bold text-white mb-1">{user?.name}</h2>
          <Badge variant={role === 'student' ? 'cyan' : role === 'faculty' ? 'violet' : 'green'} className="mb-3">
            {role}
          </Badge>
          <p className="text-sm text-[#4a6080]">{user?.department}</p>

          {studentInfo && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-[rgba(0,229,255,0.06)] rounded-xl p-3">
                <p className="font-[Space_Grotesk] font-bold text-[#00e5ff]">{studentInfo.cgpa}</p>
                <p className="text-[10px] text-[#4a6080]">CGPA</p>
              </div>
              <div className="bg-[rgba(124,58,237,0.06)] rounded-xl p-3">
                <p className="font-[Space_Grotesk] font-bold text-[#9d6bff]">Sem {studentInfo.semester}</p>
                <p className="text-[10px] text-[#4a6080]">Semester</p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Details */}
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.1}}
          className="lg:col-span-2 glass-card p-6">
          <h3 className="font-[Space_Grotesk] font-semibold text-white mb-5">Account Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-[#4a6080] mb-1.5 block flex items-center gap-1.5"><Hash size={11}/> Full Name</label>
              {editing ? (
                <input value={form.name} onChange={e => setForm(f => ({...f,name:e.target.value}))} className="input-glass" />
              ) : (
                <p className="text-white font-semibold">{user?.name}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-[#4a6080] mb-1.5 block flex items-center gap-1.5"><Mail size={11}/> Email Address</label>
              <p className="text-white font-semibold font-mono text-sm">{user?.email}</p>
              <p className="text-[11px] text-[#263352] mt-0.5">Email cannot be changed</p>
            </div>
            <div>
              <label className="text-xs text-[#4a6080] mb-1.5 block flex items-center gap-1.5"><Building size={11}/> Department</label>
              {editing ? (
                <input value={form.department} onChange={e => setForm(f => ({...f,department:e.target.value}))} className="input-glass" />
              ) : (
                <p className="text-white font-semibold">{user?.department}</p>
              )}
            </div>
            {studentInfo && (
              <>
                <div>
                  <label className="text-xs text-[#4a6080] mb-1.5 block flex items-center gap-1.5"><Hash size={11}/> Roll Number</label>
                  <p className="text-white font-semibold font-mono">{studentInfo.rollNo}</p>
                </div>
                <div>
                  <label className="text-xs text-[#4a6080] mb-1.5 block flex items-center gap-1.5"><Calendar size={11}/> Section</label>
                  <p className="text-white font-semibold">Section {studentInfo.section}</p>
                </div>
              </>
            )}
            <div>
              <label className="text-xs text-[#4a6080] mb-1.5 block flex items-center gap-1.5"><Calendar size={11}/> Member Since</label>
              <p className="text-white font-semibold">{new Date(user?.createdAt ?? '').toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'})}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
