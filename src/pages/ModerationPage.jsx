import { useState } from 'react';
import { motion } from 'framer-motion';
import ModerationStats from '../components/moderation/ModerationStats';
import ModerationCard from '../components/moderation/ModerationCard';
import AuditLogList from '../components/moderation/AuditLogList';
import Loader from '../components/ui/Loader';
import EmptyState from '../components/ui/EmptyState';
import { useFlaggedPosts, useModerationStats, useAuditLogs } from '../hooks/useModeration';
import { HiOutlineShieldCheck } from 'react-icons/hi';

const tabs = [
  { id: 'flagged', label: 'Flagged Posts' },
  { id: 'audit', label: 'Audit Logs' },
];

export default function ModerationPage() {
  const [activeTab, setActiveTab] = useState('flagged');
  const { data: flaggedData, isLoading: postsLoading } = useFlaggedPosts();
  const { data: stats, isLoading: statsLoading } = useModerationStats();
  const { data: auditLogs, isLoading: logsLoading } = useAuditLogs();

  const flaggedPosts = flaggedData?.posts || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Moderation Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">Review and manage flagged content</p>
      </div>

      {/* Stats — loaded independently via /moderator/stats */}
      {statsLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton h-24 rounded-2xl" />
          ))}
        </div>
      ) : (
        stats && <ModerationStats stats={stats} />
      )}

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-surface-overlay/30 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-accent text-white shadow-glow'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'flagged' && (
        <div>
          {postsLoading ? (
            <Loader text="Loading flagged posts..." />
          ) : flaggedPosts.length === 0 ? (
            <EmptyState
              icon={HiOutlineShieldCheck}
              title="All clear!"
              description="No flagged posts to review right now."
            />
          ) : (
            <div className="space-y-4">
              {flaggedPosts.map((post, index) => (
                <ModerationCard key={post.post_id || index} post={post} index={index} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
          <AuditLogList logs={auditLogs} isLoading={logsLoading} />
        </div>
      )}
    </motion.div>
  );
}
