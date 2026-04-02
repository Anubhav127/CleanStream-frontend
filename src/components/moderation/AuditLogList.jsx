import { motion } from 'framer-motion';
import {
  HiOutlineClock,
  HiOutlineClipboardList,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
} from 'react-icons/hi';

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (seconds < 60) return 'just now';
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

const actionConfig = {
  APPROVED: { icon: HiOutlineCheckCircle, color: 'text-status-approved bg-status-approved/10' },
  REJECTED: { icon: HiOutlineXCircle, color: 'text-status-rejected bg-status-rejected/10' },
  MODERATION_APPROVED: { icon: HiOutlineCheckCircle, color: 'text-status-approved bg-status-approved/10' },
  MODERATION_REJECTED: { icon: HiOutlineXCircle, color: 'text-status-rejected bg-status-rejected/10' },
  MODERATION_FLAGGED: { icon: HiOutlineClipboardList, color: 'text-status-flagged bg-status-flagged/10' },
};

export default function AuditLogList({ logs, isLoading }) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-14 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!logs || logs.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted text-sm">
        No audit logs yet.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log, index) => {
        const config = actionConfig[log.action] || {
          icon: HiOutlineClipboardList,
          color: 'text-text-muted bg-surface-overlay',
        };
        const ActionIcon = config.icon;

        return (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-surface-overlay/20 hover:bg-surface-overlay/40 transition-colors"
          >
            <div className={`p-2 rounded-lg shrink-0 ${config.color}`}>
              <ActionIcon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-text-primary font-medium truncate">
                {log.action}
              </p>
              <p className="text-xs text-text-muted truncate">
                Post: {log.post_id?.slice(0, 8)}...
                {log.performed_by && log.performed_by !== 'SYSTEM' && (
                  <> · By: {log.performed_by?.slice(0, 8)}...</>
                )}
                {log.performed_by === 'SYSTEM' && ' · By: System'}
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs text-text-muted shrink-0">
              <HiOutlineClock className="w-3 h-3" />
              <span>{timeAgo(log.created_at)}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
