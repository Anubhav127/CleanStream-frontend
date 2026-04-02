import { motion } from 'framer-motion';
import {
  HiOutlineShieldCheck,
  HiOutlineExclamation,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineClock,
} from 'react-icons/hi';

function StatCard({ icon: Icon, label, value, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-xl ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-sm text-text-secondary">{label}</span>
      </div>
      <p className="text-2xl font-bold text-text-primary">{value ?? '—'}</p>
    </motion.div>
  );
}

export default function ModerationStats({ stats }) {
  const statItems = [
    {
      icon: HiOutlineShieldCheck,
      label: 'Total Reviewed',
      value: stats?.total,
      color: 'bg-accent/10 text-accent',
    },
    {
      icon: HiOutlineClock,
      label: 'Pending',
      value: stats?.pending,
      color: 'bg-status-pending/10 text-status-pending',
    },
    {
      icon: HiOutlineCheckCircle,
      label: 'Approved',
      value: stats?.approved,
      color: 'bg-status-approved/10 text-status-approved',
    },
    {
      icon: HiOutlineExclamation,
      label: 'Flagged',
      value: stats?.flagged,
      color: 'bg-status-flagged/10 text-status-flagged',
    },
    {
      icon: HiOutlineXCircle,
      label: 'Rejected',
      value: stats?.rejected,
      color: 'bg-status-rejected/10 text-status-rejected',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1">
      {statItems.map((item, index) => (
        <StatCard key={item.label} {...item} index={index} />
      ))}
    </div>
  );
}
