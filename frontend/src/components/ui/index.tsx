import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger' | 'violet';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary', size = 'md', loading, icon, children, className, disabled, ...props
}) => {
  const base = 'inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 cursor-pointer border-none font-[Inter]';
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' };
  const variants = {
    primary: 'bg-gradient-to-r from-[#00e5ff] to-[#0099bb] text-[#0a0e17] hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:-translate-y-px',
    ghost: 'bg-transparent text-[#00e5ff] border border-[rgba(0,229,255,0.3)] hover:bg-[rgba(0,229,255,0.1)] hover:border-[rgba(0,229,255,0.6)]',
    danger: 'bg-gradient-to-r from-[#ff2d78] to-[#cc1155] text-white hover:shadow-[0_0_20px_rgba(255,45,120,0.4)] hover:-translate-y-px',
    violet: 'bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:-translate-y-px',
  };
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={clsx(base, sizes[size], variants[variant], (disabled || loading) && 'opacity-50 cursor-not-allowed', className)}
      disabled={disabled || loading}
      {...(props as any)}
    >
      {loading ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : icon}
      {children}
    </motion.button>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'cyan' | 'violet' | 'green';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className, hover = true, glow, onClick }) => (
  <motion.div
    whileHover={hover ? { y: -2 } : {}}
    onClick={onClick}
    className={clsx('glass-card p-5', glow && `glow-${glow}`, onClick && 'cursor-pointer', className)}
  >
    {children}
  </motion.div>
);

interface BadgeProps { children: React.ReactNode; variant?: 'cyan' | 'violet' | 'green' | 'red' | 'orange'; className?: string; }
export const Badge: React.FC<BadgeProps> = ({ children, variant = 'cyan', className }) => (
  <span className={clsx('badge', `badge-${variant}`, className)}>{children}</span>
);

interface StatRingProps { percentage: number; size?: number; color?: string; label?: string; value?: string; }
export const StatRing: React.FC<StatRingProps> = ({ percentage, size = 80, color = '#00e5ff', label, value }) => {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percentage / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 6px ${color}88)` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold" style={{ color }}>{value ?? `${percentage}%`}</span>
        </div>
      </div>
      {label && <span className="text-[11px] text-[#4a6080] text-center">{label}</span>}
    </div>
  );
};

interface SkeletonProps { className?: string; }
export const Skeleton: React.FC<SkeletonProps> = ({ className }) => (
  <div className={clsx('shimmer', className)} />
);

interface SectionHeaderProps { title: string; subtitle?: string; action?: React.ReactNode; }
export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, action }) => (
  <div className="flex items-start justify-between mb-6">
    <div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle mt-1">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

interface ProgressBarProps { value: number; max?: number; color?: string; className?: string; }
export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max = 100, color = '#00e5ff', className }) => (
  <div className={clsx('progress-bar', className)}>
    <div className="progress-fill" style={{ width: `${Math.min((value / max) * 100, 100)}%`, background: color }} />
  </div>
);

export const LoadingScreen: React.FC = () => (
  <div className="fixed inset-0 bg-[#0a0e17] flex items-center justify-center z-50">
    <div className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 relative">
        <div className="w-16 h-16 border-4 border-[rgba(0,229,255,0.1)] border-t-[#00e5ff] rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-6 h-6 bg-[#00e5ff] rounded-full blur-sm opacity-50" />
        </div>
      </div>
      <p className="text-[#00e5ff] font-[Space_Grotesk] text-lg font-semibold">CampusConnect</p>
      <p className="text-[#4a6080] text-sm mt-1">Loading...</p>
    </div>
  </div>
);

interface EmptyStateProps { icon: React.ReactNode; title: string; description?: string; action?: React.ReactNode; }
export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="text-[#263352] mb-4">{icon}</div>
    <h3 className="text-[#4a6080] font-semibold mb-1">{title}</h3>
    {description && <p className="text-[#3a4f73] text-sm mb-4">{description}</p>}
    {action}
  </div>
);
