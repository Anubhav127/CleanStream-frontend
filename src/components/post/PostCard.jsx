import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineClock, HiOutlineTrash, HiOutlineHeart, HiHeart } from 'react-icons/hi';
import Avatar from '../ui/Avatar';
import StatusBadge from '../ui/StatusBadge';
import { useAuth } from '../../hooks/useAuth';
import { useDeletePost } from '../../hooks/usePosts';
import { useToggleLike } from '../../hooks/useInteractions';

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (seconds < 60) return 'just now';
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function PostCard({ post, showStatus = false, index = 0 }) {
  const { user } = useAuth();
  const deletePost = useDeletePost();
  const toggleLike = useToggleLike();

  const isOwner = user?.id === post.user_id;

  const handleLike = () => {
    toggleLike.mutate(post.id);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="glass-card-hover p-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <Link
          to={`/profile/${post.user_id}`}
          className="flex items-center gap-3 group"
        >
          <Avatar username={post.username || post.user_id} size="md" />
          <div>
            <p className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
              {post.username || 'User'}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-text-muted">
              <HiOutlineClock className="w-3 h-3" />
              <span>{timeAgo(post.created_at)}</span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {showStatus && <StatusBadge status={post.status} />}
          {isOwner && (
            <button
              onClick={() => deletePost.mutate(post.id)}
              disabled={deletePost.isPending}
              className="p-2 rounded-lg text-text-muted hover:text-status-rejected hover:bg-status-rejected/10 transition-colors"
              title="Delete post"
            >
              <HiOutlineTrash className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Text */}
      {post.text && (
        <p className="text-text-primary text-sm leading-relaxed mb-3 whitespace-pre-wrap">
          {post.text}
        </p>
      )}

      {/* Media */}
      {(post.media_url || post.image_url) && (
        <div className="rounded-xl overflow-hidden border border-surface-border/30 mb-3">
          <img
            src={post.media_url || post.image_url}
            alt="Post media"
            className="w-full object-cover max-h-[500px] bg-surface-overlay"
            loading="lazy"
          />
        </div>
      )}

      {/* Actions bar */}
      <div className="flex items-center gap-4 pt-2 border-t border-surface-border/20">
        <button
          onClick={handleLike}
          disabled={toggleLike.isPending}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${
            post.liked_by_user
              ? 'text-status-rejected bg-status-rejected/10'
              : 'text-text-muted hover:text-status-rejected hover:bg-status-rejected/5'
          }`}
        >
          {post.liked_by_user ? (
            <HiHeart className="w-4 h-4" />
          ) : (
            <HiOutlineHeart className="w-4 h-4" />
          )}
          <span className="font-medium">
            {post.like_count > 0 ? post.like_count : ''}
          </span>
        </button>
      </div>
    </motion.article>
  );
}
