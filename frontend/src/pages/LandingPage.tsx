import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Zap, Shield, BarChart3, Users, BookOpen, MessageSquare, Star, ChevronDown } from 'lucide-react';

const Particle: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div className="absolute w-1 h-1 bg-[#00e5ff] rounded-full opacity-30" style={{ animation: 'float 6s ease-in-out infinite', ...style }} />
);

const features = [
  { icon: <BarChart3 size={24} />, title: 'Smart Analytics', desc: 'Real-time dashboards with attendance heatmaps, GPA trends, and department statistics.', color: '#00e5ff' },
  { icon: <Shield size={24} />, title: 'Role-Based Access', desc: 'Granular access control for Students, Faculty, and Administrators.', color: '#7c3aed' },
  { icon: <Zap size={24} />, title: 'Live Notifications', desc: 'Instant alerts for assignment deadlines, attendance drops, and announcements.', color: '#00ff88' },
  { icon: <Users size={24} />, title: 'Attendance Tracking', desc: 'Automated attendance with subject-wise percentage rings and alert thresholds.', color: '#ff6b35' },
  { icon: <BookOpen size={24} />, title: 'Academic Portal', desc: 'Course management, grade books, assignment submissions, and timetables.', color: '#ff2d78' },
  { icon: <MessageSquare size={24} />, title: 'Communication Hub', desc: 'Direct messaging, class group chats, and announcement boards in real time.', color: '#9d6bff' },
];

const stats = [
  { value: '1,240+', label: 'Students' },
  { value: '68', label: 'Faculty' },
  { value: '95', label: 'Courses' },
  { value: '99.9%', label: 'Uptime' },
];

export default function LandingPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -100]);

  const particles = Array.from({ length: 20 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 6}s`,
    animationDuration: `${4 + Math.random() * 4}s`,
  }));

  return (
    <div className="min-h-screen bg-[#0a0e17] overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-4 bg-[rgba(10,14,23,0.8)] backdrop-blur-xl border-b border-[rgba(0,229,255,0.06)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center pulse-glow">
            <span className="text-[#0a0e17] font-bold text-sm">CC</span>
          </div>
          <span className="font-[Space_Grotesk] font-bold text-lg text-white">CampusConnect</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-[#4a6080]">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#stats" className="hover:text-white transition-colors">About</a>
          <a href="#roles" className="hover:text-white transition-colors">Roles</a>
        </div>
        <Link to="/login">
          <button className="btn-primary text-sm px-5 py-2">
            Launch App <ArrowRight size={14} />
          </button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((p, i) => <Particle key={i} style={p} />)}
          {/* Grid */}
          <div className="absolute inset-0 grid-overlay opacity-50" />
          {/* Radial glow */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,229,255,0.08) 0%, transparent 60%)',
          }} />
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 60% 40% at 70% 60%, rgba(124,58,237,0.06) 0%, transparent 60%)',
          }} />
        </div>

        <motion.div style={{ y: heroY }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge badge-cyan mb-6 inline-flex">
              <Star size={10} className="mr-1" /> Diploma Final Year Project 2025
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[Space_Grotesk] text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            The Future of{' '}
            <span className="gradient-text-cyan">Campus</span>
            <br />Management is Here
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#94a3b8] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            CampusConnect unifies attendance, academics, fees, and communication into one
            intelligent, real-time platform — built for the modern college ecosystem.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/login">
              <button className="btn-primary px-8 py-3 text-base">
                Get Started <ArrowRight size={16} />
              </button>
            </Link>
            <a href="#features">
              <button className="btn-ghost px-8 py-3 text-base">
                Explore Features
              </button>
            </a>
          </motion.div>

          {/* Demo badge */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-[#4a6080]"
          >
            <span>👤 student@campus.edu / student123</span>
            <span>•</span>
            <span>🧑‍🏫 faculty@campus.edu / faculty123</span>
            <span>•</span>
            <span>🔧 admin@campus.edu / admin123</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#263352]">
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 border-y border-[rgba(0,229,255,0.06)]">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="text-center">
              <p className="font-[Space_Grotesk] text-3xl font-bold gradient-text-cyan">{s.value}</p>
              <p className="text-[#4a6080] text-sm mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="font-[Space_Grotesk] text-3xl md:text-4xl font-bold text-white mb-3">
            Everything Your Campus Needs
          </motion.h2>
          <p className="text-[#4a6080] text-lg">One platform. Every operation. Perfectly integrated.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass-card p-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${f.color}18`, color: f.color, border: `1px solid ${f.color}30` }}>
                {f.icon}
              </div>
              <h3 className="font-[Space_Grotesk] font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-[#4a6080] text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="py-20 px-6 bg-[rgba(0,229,255,0.02)] border-y border-[rgba(0,229,255,0.06)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-[Space_Grotesk] text-3xl md:text-4xl font-bold text-white mb-3">Built for Every Role</h2>
            <p className="text-[#4a6080]">Tailored experiences for each member of your institution.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { role: 'Student', color: '#00e5ff', icon: '🎓', features: ['View attendance & grades', 'Submit assignments', 'Track fee payments', 'Apply for leave', 'Chat with faculty'] },
              { role: 'Faculty', color: '#7c3aed', icon: '🧑‍🏫', features: ['Mark attendance', 'Upload assignments', 'Manage grade books', 'Post announcements', 'Approve leave requests'] },
              { role: 'Admin', color: '#00ff88', icon: '🔧', features: ['Manage all users', 'System-wide analytics', 'Fee structure control', 'Department management', 'Audit logs & reports'] },
            ].map((r, i) => (
              <motion.div key={r.role}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="glass-card p-6"
                style={{ borderColor: `${r.color}20` }}>
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="font-[Space_Grotesk] font-bold text-xl mb-4" style={{ color: r.color }}>{r.role}</h3>
                <ul className="space-y-2">
                  {r.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#94a3b8]">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: r.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,229,255,0.06) 0%, transparent 70%)' }} />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="font-[Space_Grotesk] text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Campus?
          </h2>
          <p className="text-[#4a6080] mb-8 text-lg">Login with demo credentials and explore all features.</p>
          <Link to="/login">
            <button className="btn-primary px-10 py-4 text-base">
              Launch CampusConnect <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgba(0,229,255,0.06)] py-8 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center">
            <span className="text-[#0a0e17] font-bold text-xs">CC</span>
          </div>
          <span className="font-[Space_Grotesk] font-bold text-white text-sm">CampusConnect</span>
        </div>
        <p className="text-[#263352] text-xs">© 2025 CampusConnect — Final Year Diploma Project. All rights reserved.</p>
      </footer>
    </div>
  );
}
