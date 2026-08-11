import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Monitor, Bell, Shield, Key } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { SectionHeader } from '../components/ui';
import { clsx } from 'clsx';

export default function SettingsPage() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  const [notifs, setNotifs] = useState({ email: true, push: true, weekly: false });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout title="Settings" subtitle="Preferences and system configurations">
      <SectionHeader title="Settings" subtitle="Manage your app experience" />

      {saved && (
        <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}
          className="mb-5 p-3 bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)] rounded-xl text-sm text-[#00ff88]">
          ✓ Settings saved successfully!
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Appearance */}
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[rgba(0,229,255,0.1)] text-[#00e5ff] flex items-center justify-center">
              <Monitor size={18} />
            </div>
            <h3 className="font-[Space_Grotesk] font-semibold text-white">Appearance</h3>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-[#4a6080]">Choose your preferred theme. (Currently locked to futuristic dark mode for demo)</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'dark', icon: <Moon size={16}/>, label: 'Dark' },
                { id: 'light', icon: <Sun size={16}/>, label: 'Light' },
                { id: 'system', icon: <Monitor size={16}/>, label: 'System' },
              ].map(t => (
                <button key={t.id} onClick={() => setTheme(t.id as any)}
                  className={clsx('flex flex-col items-center gap-2 p-3 rounded-xl border transition-all',
                    theme === t.id ? 'border-[#00e5ff] bg-[rgba(0,229,255,0.08)] text-[#00e5ff]' : 'border-[rgba(255,255,255,0.06)] text-[#4a6080] hover:border-[rgba(255,255,255,0.15)]'
                  )}>
                  {t.icon}
                  <span className="text-xs font-semibold">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[rgba(124,58,237,0.1)] text-[#7c3aed] flex items-center justify-center">
              <Bell size={18} />
            </div>
            <h3 className="font-[Space_Grotesk] font-semibold text-white">Notifications</h3>
          </div>
          <div className="space-y-4">
            {[
              { id: 'email', label: 'Email Notifications', desc: 'Receive important updates via email' },
              { id: 'push', label: 'Push Notifications', desc: 'In-app alerts for attendance and deadlines' },
              { id: 'weekly', label: 'Weekly Summary', desc: 'Get a weekly digest of your academic progress' },
            ].map(n => (
              <div key={n.id} className="flex items-center justify-between p-3 bg-[rgba(255,255,255,0.02)] rounded-xl border border-[rgba(255,255,255,0.05)]">
                <div>
                  <p className="text-sm font-semibold text-white">{n.label}</p>
                  <p className="text-xs text-[#4a6080] mt-0.5">{n.desc}</p>
                </div>
                <button
                  onClick={() => setNotifs(s => ({ ...s, [n.id]: !s[n.id as keyof typeof s] }))}
                  className={clsx('w-10 h-5 rounded-full relative transition-colors', notifs[n.id as keyof typeof notifs] ? 'bg-[#00e5ff]' : 'bg-[#263352]')}>
                  <div className={clsx('absolute top-0.5 left-0.5 w-4 h-4 bg-[#0a0e17] rounded-full transition-transform',
                    notifs[n.id as keyof typeof notifs] ? 'translate-x-5' : 'translate-x-0'
                  )} />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Security */}
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[rgba(0,255,136,0.1)] text-[#00ff88] flex items-center justify-center">
              <Shield size={18} />
            </div>
            <h3 className="font-[Space_Grotesk] font-semibold text-white">Security</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="flex items-center justify-between p-4 bg-[rgba(255,255,255,0.02)] rounded-xl border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.04)] transition-colors text-left">
              <div>
                <p className="text-sm font-semibold text-white">Change Password</p>
                <p className="text-xs text-[#4a6080] mt-0.5">Update your account password</p>
              </div>
              <Key size={16} className="text-[#4a6080]" />
            </button>
            <button className="flex items-center justify-between p-4 bg-[rgba(255,255,255,0.02)] rounded-xl border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.04)] transition-colors text-left">
              <div>
                <p className="text-sm font-semibold text-white">Two-Factor Authentication</p>
                <p className="text-xs text-[#4a6080] mt-0.5">Add an extra layer of security</p>
              </div>
              <Shield size={16} className="text-[#4a6080]" />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={handleSave} className="btn-primary">Save Preferences</button>
      </div>
    </AppLayout>
  );
}
