import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, Trash2, Edit, Shield } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { mockUsers } from '../lib/mockData';
import type { Role } from '../types';

const container = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.05}} };
const item = { hidden:{opacity:0,y:10}, show:{opacity:1,y:0} };

const roleColors: Record<Role, string> = { student:'#00e5ff', faculty:'#7c3aed', admin:'#00ff88' };
const roleBadge: Record<Role, 'cyan'|'violet'|'green'> = { student:'cyan', faculty:'violet', admin:'green' };

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [users, setUsers] = useState(mockUsers);

  const filtered = users.filter(u =>
    (filterRole === 'all' || u.role === filterRole) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  const handleDelete = (id: string) => {
    setUsers(u => u.filter(user => user.id !== id));
  };

  return (
    <AppLayout title="User Management" subtitle="Manage students, faculty, and administrators">
      <SectionHeader title="User Management" subtitle={`${users.length} total users`}
        action={<button className="btn-primary text-sm"><UserPlus size={14} /> Add User</button>} />

      {/* Stats */}
      <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
        className="grid grid-cols-3 gap-4 mb-5">
        {(['student','faculty','admin'] as Role[]).map(r => (
          <div key={r} className="glass-card p-4 text-center">
            <p className="font-[Space_Grotesk] text-2xl font-bold" style={{color:roleColors[r]}}>
              {users.filter(u => u.role === r).length}
            </p>
            <p className="text-xs text-[#4a6080] capitalize mt-1">{r}s</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-52">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a6080]" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="input-glass pl-8 text-sm" placeholder="Search users by name or email..." />
        </div>
        <select value={filterRole} onChange={e => setFilterRole(e.target.value)} className="input-glass w-auto text-sm">
          <option value="all" style={{background:'#0f1525'}}>All Roles</option>
          <option value="student" style={{background:'#0f1525'}}>Students</option>
          <option value="faculty" style={{background:'#0f1525'}}>Faculty</option>
          <option value="admin" style={{background:'#0f1525'}}>Admins</option>
        </select>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="glass-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <motion.tr key={u.id} variants={item}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-[#0a0e17] flex-shrink-0"
                        style={{ background: `linear-gradient(135deg, ${roleColors[u.role]}, #7c3aed)` }}>
                        {u.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-white text-sm">{u.name}</span>
                    </div>
                  </td>
                  <td className="text-sm font-mono text-[#94a3b8]">{u.email}</td>
                  <td><Badge variant={roleBadge[u.role]}>{u.role}</Badge></td>
                  <td className="text-sm">{u.department ?? '—'}</td>
                  <td className="text-sm text-[#4a6080]">{new Date(u.createdAt).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg text-[#4a6080] hover:text-[#00e5ff] hover:bg-[rgba(0,229,255,0.08)] transition-all">
                        <Edit size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg text-[#4a6080] hover:text-[#7c3aed] hover:bg-[rgba(124,58,237,0.08)] transition-all">
                        <Shield size={13} />
                      </button>
                      <button onClick={() => handleDelete(u.id)}
                        className="p-1.5 rounded-lg text-[#4a6080] hover:text-[#ff2d78] hover:bg-[rgba(255,45,120,0.08)] transition-all">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-[#263352]">No users match your search.</div>
          )}
        </div>
      </motion.div>
    </AppLayout>
  );
}
