import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineMail } from 'react-icons/hi';
import Avatar from '../components/ui/Avatar';
import FeedList from '../components/feed/FeedList';
import Loader from '../components/ui/Loader';
import { useUser } from '../hooks/useUser';
import { useUserPosts } from '../hooks/usePosts';
import { useAuth } from '../hooks/useAuth';

export default function ProfilePage() {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const { data: profileUser, isLoading: userLoading } = useUser(userId);
  const { data: posts, isLoading: postsLoading } = useUserPosts(userId);

  const isOwnProfile = currentUser?.id === userId;

  // Fallback for when the user API doesn't exist yet — use current user data
  const displayUser = profileUser || (isOwnProfile ? currentUser : null);

  if (userLoading && !displayUser) return <Loader text="Loading profile..." />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Profile header */}
      <div className="glass-card p-6">
        <div className="flex items-start gap-4">
          <Avatar
            username={displayUser?.username || displayUser?.email || '?'}
            size="xl"
          />
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-text-primary">
              {displayUser?.username || 'User'}
            </h1>
            {displayUser?.email && (
              <div className="flex items-center gap-1.5 text-sm text-text-secondary mt-1">
                <HiOutlineMail className="w-4 h-4" />
                <span>{displayUser.email}</span>
              </div>
            )}
            <div className="flex items-center gap-4 mt-3">
              {displayUser?.role && (
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 capitalize">
                  {displayUser.role.toLowerCase()}
                </span>
              )}
              {displayUser?.created_at && (
                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  <HiOutlineCalendar className="w-3.5 h-3.5" />
                  <span>Joined {new Date(displayUser.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div>
        <h2 className="section-title">
          {isOwnProfile ? 'Your Posts' : 'Posts'}
        </h2>
        <FeedList
          posts={Array.isArray(posts) ? posts : []}
          isLoading={postsLoading}
          showStatus={isOwnProfile}
        />
      </div>
    </motion.div>
  );
}
