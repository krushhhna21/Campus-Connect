import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Download, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { Badge, SectionHeader } from '../components/ui';
import { mockFees } from '../lib/mockData';
import { clsx } from 'clsx';

const container = { hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.07}} };
const item = { hidden:{opacity:0,y:16}, show:{opacity:1,y:0} };

const statusIcon = { paid: <CheckCircle size={16} />, pending: <Clock size={16} />, overdue: <AlertCircle size={16} /> };
const statusVariant = { paid: 'green', pending: 'cyan', overdue: 'red' } as const;
const statusColor = { paid: '#00ff88', pending: '#00e5ff', overdue: '#ff2d78' };

export default function FeesPage() {
  const [paying, setPaying] = useState<string | null>(null);
  const [paid, setPaid] = useState<string[]>([]);

  const fees = mockFees.map(f => ({ ...f, status: paid.includes(f.id) ? 'paid' as const : f.status }));
  const total = fees.reduce((s, f) => s + f.amount, 0);
  const totalPaid = fees.filter(f => f.status === 'paid').reduce((s, f) => s + f.amount, 0);
  const totalDue = fees.filter(f => f.status !== 'paid').reduce((s, f) => s + f.amount, 0);

  const handlePay = async (id: string) => {
    setPaying(id);
    await new Promise(r => setTimeout(r, 1500));
    setPaid(p => [...p, id]);
    setPaying(null);
  };

  return (
    <AppLayout title="Fee Management" subtitle="Track fee payments and receipts">
      <SectionHeader title="Fee Management" subtitle="Payment history and outstanding dues" />

      <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
        {/* Summary */}
        <motion.div variants={item} className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Fees', value: `₹${total.toLocaleString()}`, color: '#00e5ff' },
            { label: 'Paid', value: `₹${totalPaid.toLocaleString()}`, color: '#00ff88' },
            { label: 'Outstanding', value: `₹${totalDue.toLocaleString()}`, color: totalDue > 0 ? '#ff2d78' : '#00ff88' },
          ].map(s => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className="font-[Space_Grotesk] text-xl font-bold" style={{color:s.color}}>{s.value}</p>
              <p className="text-xs text-[#4a6080] mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Fee items */}
        {fees.map(f => (
          <motion.div key={f.id} variants={item}
            className={clsx('glass-card p-5 transition-all', f.status === 'paid' && 'border-[rgba(0,255,136,0.15)]')}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${statusColor[f.status]}15`, color: statusColor[f.status] }}>
                  <CreditCard size={18} />
                </div>
                <div>
                  <p className="font-semibold text-white">{f.title}</p>
                  <p className="text-xs text-[#4a6080] mt-0.5">
                    Due: {new Date(f.dueDate).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}
                    {f.paidAt && ` · Paid on ${new Date(f.paidAt).toLocaleDateString('en-IN', {day:'numeric',month:'short'})}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-[Space_Grotesk] font-bold text-xl text-white">₹{f.amount.toLocaleString()}</p>
                <Badge variant={statusVariant[f.status]}>{statusIcon[f.status]} {f.status}</Badge>
                {f.status === 'paid' ? (
                  <button className="btn-ghost text-sm"><Download size={13} /> Receipt</button>
                ) : (
                  <button className="btn-primary text-sm" onClick={() => handlePay(f.id)} disabled={paying === f.id}>
                    {paying === f.id
                      ? <><span className="w-3 h-3 border-2 border-[#0a0e17] border-t-transparent rounded-full animate-spin" /> Processing...</>
                      : 'Pay Now'
                    }
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </AppLayout>
  );
}
