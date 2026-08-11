import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, LogIn, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { mockUsers, DEMO_ACCOUNTS } from '../lib/mockData';
import type { Role } from '../types';

const roles: { value: Role; label: string; icon: string; color: string }[] = [
  { value: 'student', label: 'Student', icon: '🎓', color: '#00e5ff' },
  { value: 'faculty', label: 'Faculty', icon: '🧑‍🏫', color: '#7c3aed' },
  { value: 'admin',   label: 'Admin',   icon: '🔧', color: '#00ff88' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<Role>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fillDemo = () => {
    const creds = DEMO_ACCOUNTS[selectedRole];
    setEmail(creds.email);
    setPassword(creds.password);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    const creds = DEMO_ACCOUNTS[selectedRole];
    if (email === creds.email && password === creds.password) {
      const user = mockUsers.find(u => u.email === email);
      if (user) {
        login(user, `mock-jwt-token-${user.id}`);
        navigate('/dashboard');
      }
    } else {
      setError('Invalid credentials. Use the demo credentials below.');
    }
    setLoading(false);
  };

  const rc = roles.find(r => r.value === selectedRole)!;

  return (
    <div className="min-h-screen bg-[#0a0e17] flex overflow-hidden relative">
      {/* Background effects */}
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(0,229,255,0.06) 0%, transparent 60%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 40% at 80% 30%, rgba(124,58,237,0.08) 0%, transparent 50%)' }} />

      {/* Left panel - branding */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-12 relative">
        <Link to="/" className="flex items-center gap-2 text-[#4a6080] hover:text-white transition-colors text-sm">
          <ArrowLeft size={14} /> Back to home
        </Link>
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center pulse-glow">
              <span className="text-[#0a0e17] font-bold text-lg">CC</span>
            </div>
            <span className="font-[Space_Grotesk] font-bold text-2xl text-white">CampusConnect</span>
          </div>
          <h2 className="font-[Space_Grotesk] text-4xl font-bold text-white mb-4 leading-tight">
            Smart College<br />Management System
          </h2>
          <p className="text-[#4a6080] text-lg leading-relaxed mb-10">
            Your intelligent gateway to seamless campus operations — attendance, academics, fees, and communication, all in one place.
          </p>
          <div className="space-y-4">
            {[
              { icon: '✅', text: 'Role-based dashboards with real-time analytics' },
              { icon: '📊', text: 'Automated attendance tracking and alerts' },
              { icon: '💬', text: 'Integrated messaging and announcement system' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="text-lg">{item.icon}</span>
                <span className="text-[#94a3b8] text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[#263352] text-xs">© 2025 CampusConnect — Final Year Project</p>
      </div>

      {/* Right panel - login form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="w-full max-w-md">
          <div className="glass p-8 rounded-2xl">
            <div className="lg:hidden flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center">
                <span className="text-[#0a0e17] font-bold text-xs">CC</span>
              </div>
              <span className="font-[Space_Grotesk] font-bold text-white">CampusConnect</span>
            </div>

            <h1 className="font-[Space_Grotesk] text-2xl font-bold text-white mb-1">Welcome back</h1>
            <p className="text-[#4a6080] text-sm mb-6">Select your role and sign in to continue</p>

            {/* Role selector */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {roles.map(r => (
                <button key={r.value} onClick={() => { setSelectedRole(r.value); setError(''); }}
                  className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                    selectedRole === r.value
                      ? 'border-current bg-[rgba(0,229,255,0.08)]'
                      : 'border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)]'
                  }`}
                  style={{ borderColor: selectedRole === r.value ? r.color : undefined, color: selectedRole === r.value ? r.color : '#4a6080' }}>
                  <div className="text-xl mb-1">{r.icon}</div>
                  <div className="text-xs font-semibold">{r.label}</div>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-[#4a6080] font-medium mb-1.5 block">Email Address</label>
                <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  placeholder={`${selectedRole}@campus.edu`} className="input-glass" />
              </div>
              <div>
                <label className="text-xs text-[#4a6080] font-medium mb-1.5 block">Password</label>
                <div className="relative">
                  <input id="password" type={showPass ? 'text' : 'password'} value={password}
                    onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="input-glass pr-10" />
                  <button type="button" onClick={() => setShowPass(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a6080] hover:text-white transition-colors">
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    className="bg-[rgba(255,45,120,0.1)] border border-[rgba(255,45,120,0.3)] rounded-lg px-3 py-2 text-xs text-[#ff2d78]">
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                {loading ? <span className="w-4 h-4 border-2 border-[#0a0e17] border-t-transparent rounded-full animate-spin" /> : <LogIn size={14} />}
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {/* Demo helper */}
            <div className="mt-5 p-3 bg-[rgba(0,229,255,0.04)] border border-[rgba(0,229,255,0.1)] rounded-xl">
              <p className="text-[11px] text-[#4a6080] mb-2">
                Demo credentials for <span style={{ color: rc.color }} className="font-semibold">{rc.label}</span>:
              </p>
              <p className="text-[11px] text-[#94a3b8] font-mono">{DEMO_ACCOUNTS[selectedRole].email}</p>
              <p className="text-[11px] text-[#94a3b8] font-mono">{DEMO_ACCOUNTS[selectedRole].password}</p>
              <button onClick={fillDemo} className="mt-2 text-[11px] font-semibold hover:underline" style={{ color: rc.color }}>
                Auto-fill credentials →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
