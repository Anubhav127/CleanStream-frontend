import { useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  HiOutlineDesktopComputer,
  HiOutlineDeviceMobile,
  HiOutlineGlobeAlt,
  HiOutlineTrash,
} from 'react-icons/hi';
import { authApi } from '../../api/authApi';
import Loader from '../ui/Loader';
import EmptyState from '../ui/EmptyState';
import toast from 'react-hot-toast';

function getDeviceIcon(userAgent) {
  if (!userAgent) return HiOutlineGlobeAlt;
  const ua = userAgent.toLowerCase();
  if (ua.includes('mobile') || ua.includes('android') || ua.includes('iphone'))
    return HiOutlineDeviceMobile;
  return HiOutlineDesktopComputer;
}

function parseUserAgent(userAgent) {
  if (!userAgent) return 'Unknown Device';

  const browsers = ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera'];
  const oses = ['Windows', 'Mac', 'Linux', 'Android', 'iOS'];

  const browser = browsers.find((b) => userAgent.includes(b)) || 'Browser';
  const os = oses.find((o) => userAgent.includes(o)) || 'OS';

  return `${browser} on ${os}`;
}

export default function ActiveSessionsList() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['sessions'],
    queryFn: async () => {
      const { data } = await authApi.getActiveSessions();
      return data.data; // { sessions, currentSessionId }
    },
  });

  const sessions = data?.sessions || [];
  const currentSessionId = data?.currentSessionId;

  // Sort current session first
  const sortedSessions = [...sessions].sort((a, b) => {
    if (a.id === currentSessionId) return -1;
    if (b.id === currentSessionId) return 1;
    return 0;
  });

  const handleRemoveSession = async (sessionId) => {
    try {
      await authApi.logout({ sessionId });
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
      toast.success('Session removed');
    } catch {
      toast.error('Failed to remove session');
    }
  };

  const handleLogoutAll = async () => {
    try {
      await authApi.logout({ logoutAll: true });
      window.location.href = '/login';
    } catch {
      toast.error('Failed to logout all sessions');
    }
  };

  if (isLoading) return <Loader text="Loading sessions..." />;

  if (!sessions || sessions.length === 0) {
    return (
      <EmptyState
        icon={HiOutlineDesktopComputer}
        title="No active sessions"
        description="You don't have any active sessions."
      />
    );
  }

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Active Sessions</h3>
        {sessions.length > 1 && (
          <button
            onClick={handleLogoutAll}
            className="text-xs text-status-rejected hover:text-status-rejected/80 transition-colors font-medium"
          >
            Logout All
          </button>
        )}
      </div>

      <div className="space-y-2">
        {sortedSessions.map((session, index) => {
          const DeviceIcon = getDeviceIcon(session.user_agent);
          const isCurrent = session.id === currentSessionId;

          return (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-3 p-3 rounded-xl transition-colors group ${
                isCurrent
                  ? 'bg-accent/5 border border-accent/20'
                  : 'bg-surface-overlay/30 hover:bg-surface-overlay/50'
              }`}
            >
              <div className={`p-2 rounded-lg ${isCurrent ? 'bg-accent/20 text-accent' : 'bg-accent/10 text-accent'}`}>
                <DeviceIcon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {parseUserAgent(session.user_agent)}
                  </p>
                  {isCurrent && (
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-accent/15 text-accent shrink-0">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-muted">
                  {session.ip_address || 'Unknown IP'} · {session.id?.slice(0, 8)}...
                </p>
              </div>
              {!isCurrent && (
                <button
                  onClick={() => handleRemoveSession(session.id)}
                  className="p-2 rounded-lg text-text-muted hover:text-status-rejected hover:bg-status-rejected/10 transition-colors opacity-0 group-hover:opacity-100"
                  title="Remove session"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
