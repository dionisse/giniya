import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

/** Carte de statistique */
export function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  accent = '#115334',
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  delta?: string;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#FDFBF2] border border-[#115334]/12 rounded-[16px] p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <div
          className="w-10 h-10 rounded-[12px] flex items-center justify-center"
          style={{ backgroundColor: `${accent}18`, color: accent }}
        >
          <Icon className="w-[20px] h-[20px]" />
        </div>
        {delta && (
          <span className="text-[12px] font-medium text-[#115334]/60">
            {delta}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span
          className="text-[26px] font-bold text-[#115334] leading-none"
          style={{ fontFamily: "'Averia Serif Libre', serif" }}
        >
          {value}
        </span>
        <span className="text-[13px] text-[#115334]/65">{label}</span>
      </div>
    </motion.div>
  );
}

/** Carte conteneurs avec titre */
export function Card({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#FDFBF2] border border-[#115334]/12 rounded-[16px] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h3
            className="text-[17px] font-bold text-[#115334] leading-tight"
            style={{ fontFamily: "'Averia Serif Libre', serif" }}
          >
            {title}
          </h3>
          {subtitle && (
            <span className="text-[12px] text-[#115334]/55">{subtitle}</span>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

/** Barre de progression */
export function ProgressBar({
  value,
  max,
  color = '#115334',
}: {
  value: number;
  max: number;
  color?: string;
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full h-2 rounded-full bg-[#115334]/10 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

/** Badge */
export function Badge({
  children,
  color = '#115334',
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap"
      style={{ backgroundColor: `${color}18`, color }}
    >
      {children}
    </span>
  );
}

/** Ligne de liste */
export function ListRow({
  avatar,
  title,
  meta,
  right,
}: {
  avatar?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-[#115334]/8 last:border-b-0">
      {avatar}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col gap-0.5">
          <span className="text-[14px] font-medium text-[#115334] truncate">
            {title}
          </span>
          {meta && (
            <span className="text-[12px] text-[#115334]/55 truncate">
              {meta}
            </span>
          )}
        </div>
      </div>
      {right}
    </div>
  );
}

/** Avatar initiales */
export function Avatar({ name, color = '#115334' }: { name: string; color?: string }) {
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-[#F9F4EC] text-[13px] font-semibold shrink-0"
      style={{ backgroundColor: color }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

/** En-tête de page (titre + description) */
export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-1 mb-6"
    >
      <h2
        className="text-[24px] sm:text-[28px] font-bold text-[#115334] leading-tight"
        style={{ fontFamily: "'Averia Serif Libre', serif" }}
      >
        {title}
      </h2>
      <p className="text-[14px] text-[#115334]/65">{description}</p>
    </motion.div>
  );
}
