import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, BookOpen, ClipboardCheck, CreditCard,
  Megaphone, MessageSquare, CalendarOff, Settings, User,
  ChevronLeft, ChevronRight, Bell, LogOut, BarChart3,
  GraduationCap, ShieldCheck, X, Menu
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAuthStore } from '../../store/authStore';
import { mockNotifications } from '../../lib/mockData';
import type { Role } from '../../types';

interface NavItem { label: string; path: string; icon: React.ReactNode; roles: Role[]; }

const navItems: NavItem[] = [
  { label: 'Dashboard',    path: '/dashboard',             icon: <LayoutDashboard size={18} />, roles: ['student','faculty','admin'] },
  { label: 'Attendance',   path: '/attendance',            icon: <ClipboardCheck size={18} />,  roles: ['student','faculty','admin'] },
  { label: 'Courses',      path: '/academics/courses',     icon: <BookOpen size={18} />,        roles: ['student','faculty','admin'] },
  { label: 'Assignments',  path: '/academics/assignments', icon: <GraduationCap size={18} />,   roles: ['student','faculty'] },
  { label: 'Grades',       path: '/academics/grades',      icon: <BarChart3 size={18} />,       roles: ['student','faculty'] },
  { label: 'Fees',         path: '/fees',                  icon: <CreditCard size={18} />,      roles: ['student','admin'] },
  { label: 'Announcements',path: '/announcements',         icon: <Megaphone size={18} />,       roles: ['student','faculty','admin'] },
  { label: 'Messages',     path: '/messages',              icon: <MessageSquare size={18} />,   roles: ['student','faculty','admin'] },
  { label: 'Leave',        path: '/leave',                 icon: <CalendarOff size={18} />,     roles: ['student','faculty','admin'] },
  { label: 'User Mgmt',    path: '/admin/users',           icon: <Users size={18} />,           roles: ['admin'] },
  { label: 'Analytics',    path: '/admin/analytics',       icon: <ShieldCheck size={18} />,     roles: ['admin'] },
  { label: 'Profile',      path: '/profile',               icon: <User size={18} />,            roles: ['student','faculty','admin'] },
  { label: 'Settings',     path: '/settings',              icon: <Settings size={18} />,        roles: ['student','faculty','admin'] },
];

const roleColors: Record<Role, string> = {
  student: '#00e5ff',
  faculty: '#7c3aed',
  admin:   '#00ff88',
};

const roleLabels: Record<Role, string> = {
  student: 'Student',
  faculty: 'Faculty',
  admin:   'Admin',
};

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const role = user?.role ?? 'student';
  const unread = mockNotifications.filter(n => !n.read).length;
  const filtered = navItems.filter(n => n.roles.includes(role));

  const handleLogout = () => { logout(); navigate('/login'); };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={clsx('flex items-center gap-3 p-5 border-b border-[rgba(0,229,255,0.08)]', collapsed && 'justify-center')}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center flex-shrink-0 pulse-glow">
          <span className="text-[#0a0e17] font-bold text-sm">CC</span>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-10}}
              className="font-[Space_Grotesk] font-bold text-base text-white whitespace-nowrap">
              CampusConnect
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {filtered.map(item => (
          <NavLink key={item.path} to={item.path} onClick={() => setMobileOpen(false)}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group',
              collapsed && 'justify-center',
              isActive
                ? 'sidebar-active text-[#00e5ff] font-medium'
                : 'text-[#4a6080] hover:text-[#94a3b8] hover:bg-[rgba(255,255,255,0.04)]'
            )}>
            <span className="flex-shrink-0">{item.icon}</span>
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="whitespace-nowrap">
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-[rgba(0,229,255,0.08)]">
        <div className={clsx('flex items-center gap-3', collapsed && 'justify-center')}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-[#0a0e17]"
            style={{ background: `linear-gradient(135deg, ${roleColors[role]}, #7c3aed)` }}>
            {user?.name?.charAt(0) ?? 'U'}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
                <p className="text-[10px] truncate" style={{ color: roleColors[role] }}>{roleLabels[role]}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!collapsed && (
            <button onClick={handleLogout} className="text-[#4a6080] hover:text-[#ff2d78] transition-colors p-1 rounded">
              <LogOut size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 220 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="hidden md:flex flex-col h-screen bg-[rgba(10,14,23,0.95)] border-r border-[rgba(0,229,255,0.08)] relative flex-shrink-0 overflow-hidden"
      >
        <SidebarContent />
        <button
          onClick={() => setCollapsed(c => !c)}
          className="absolute -right-3 top-20 w-6 h-6 bg-[#151c30] border border-[rgba(0,229,255,0.2)] rounded-full flex items-center justify-center text-[#00e5ff] hover:bg-[rgba(0,229,255,0.1)] transition-colors z-10"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </motion.aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-[rgba(10,14,23,0.95)] border-b border-[rgba(0,229,255,0.08)] flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00e5ff] to-[#7c3aed] flex items-center justify-center">
            <span className="text-[#0a0e17] font-bold text-xs">CC</span>
          </div>
          <span className="font-[Space_Grotesk] font-bold text-sm text-white">CampusConnect</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="relative text-[#4a6080] hover:text-[#00e5ff] p-2" onClick={() => setShowNotif(s => !s)}>
            <Bell size={18} />
            {unread > 0 && <span className="notif-dot" />}
          </button>
          <button className="text-[#4a6080] hover:text-white p-2" onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
              className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.aside initial={{x:'-100%'}} animate={{x:0}} exit={{x:'-100%'}} transition={{type:'tween',duration:0.25}}
              className="md:hidden fixed left-0 top-0 bottom-0 w-64 bg-[#0a0e17] border-r border-[rgba(0,229,255,0.1)] z-50 overflow-y-auto">
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Notification panel */}
      <AnimatePresence>
        {showNotif && (
          <motion.div initial={{opacity:0,y:-10,scale:0.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-10,scale:0.95}}
            className="notif-panel">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(0,229,255,0.08)]">
              <span className="font-semibold text-sm text-white">Notifications</span>
              <button onClick={() => setShowNotif(false)} className="text-[#4a6080] hover:text-white"><X size={14} /></button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {mockNotifications.map(n => (
                <div key={n.id} className={clsx('px-4 py-3 border-b border-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.03)] cursor-pointer', !n.read && 'bg-[rgba(0,229,255,0.03)]')}>
                  <div className="flex items-start gap-2">
                    <div className={clsx('w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0', n.read ? 'bg-[#263352]' : 'bg-[#00e5ff]')} />
                    <div>
                      <p className="text-xs font-semibold text-white">{n.title}</p>
                      <p className="text-[11px] text-[#4a6080] mt-0.5">{n.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const TopBar: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => {
  const { user } = useAuthStore();
  const role = user?.role ?? 'student';
  const roleColors: Record<Role, string> = { student: '#00e5ff', faculty: '#7c3aed', admin: '#00ff88' };
  const [showNotif, setShowNotif] = useState(false);
  const unread = mockNotifications.filter(n => !n.read).length;

  return (
    <header className="hidden md:flex items-center justify-between px-6 py-4 border-b border-[rgba(0,229,255,0.06)]">
      <div>
        <h1 className="font-[Space_Grotesk] text-lg font-bold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-[#4a6080]">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setShowNotif(s => !s)} className="relative p-2 rounded-xl hover:bg-[rgba(255,255,255,0.05)] text-[#4a6080] hover:text-[#00e5ff] transition-colors">
          <Bell size={18} />
          {unread > 0 && <span className="notif-dot" />}
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 glass rounded-xl">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-[#0a0e17]"
            style={{ background: `linear-gradient(135deg, ${roleColors[role]}, #7c3aed)` }}>
            {user?.name?.charAt(0)}
          </div>
          <div>
            <p className="text-xs font-semibold text-white leading-none">{user?.name?.split(' ')[0]}</p>
            <p className="text-[10px] leading-none mt-0.5" style={{ color: roleColors[role] }}>{user?.role}</p>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {showNotif && (
          <motion.div initial={{opacity:0,y:-10,scale:0.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-10,scale:0.95}}
            className="notif-panel">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(0,229,255,0.08)]">
              <span className="font-semibold text-sm text-white">Notifications</span>
              <button onClick={() => setShowNotif(false)} className="text-[#4a6080] hover:text-white"><X size={14} /></button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {mockNotifications.map(n => (
                <div key={n.id} className={clsx('px-4 py-3 border-b border-[rgba(255,255,255,0.04)] hover:bg-[rgba(255,255,255,0.03)] cursor-pointer', !n.read && 'bg-[rgba(0,229,255,0.03)]')}>
                  <div className="flex items-start gap-2">
                    <div className={clsx('w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0', n.read ? 'bg-[#263352]' : 'bg-[#00e5ff]')} />
                    <div>
                      <p className="text-xs font-semibold text-white">{n.title}</p>
                      <p className="text-[11px] text-[#4a6080] mt-0.5">{n.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const AppLayout: React.FC<{ children: React.ReactNode; title: string; subtitle?: string }> = ({ children, title, subtitle }) => (
  <div className="flex h-screen overflow-hidden bg-[#0a0e17]">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden md:mt-0 mt-14">
      <TopBar title={title} subtitle={subtitle} />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 grid-overlay">
        {children}
      </main>
    </div>
  </div>
);
