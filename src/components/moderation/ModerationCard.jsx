import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheck, HiOutlineX, HiOutlineClock, HiOutlineExclamation } from 'react-icons/hi';
import Avatar from '../ui/Avatar';
import StatusBadge from '../ui/StatusBadge';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useReviewPost } from '../../hooks/useModeration';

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

export default function ModerationCard({ post, index = 0 }) {
  const reviewPost = useReviewPost();
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = () => {
    reviewPost.mutate({ postId: post.post_id, action: 'APPROVED' });
  };

  const handleReject = () => {
    reviewPost.mutate(
      { postId: post.post_id, action: 'REJECTED', reason: rejectReason },
      { onSuccess: () => setShowRejectModal(false) }
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="glass-card p-5 space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar username={post.username || post.user_id} size="md" />
            <div>
              <p className="text-sm font-semibold text-text-primary">
                {post.username || 'User'}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-text-muted">
                <HiOutlineClock className="w-3 h-3" />
                <span>{timeAgo(post.created_at)}</span>
              </div>
            </div>
          </div>
          <StatusBadge status={post.status} />
        </div>

        {/* Content */}
        {post.text && (
          <p className="text-text-primary text-sm leading-relaxed whitespace-pre-wrap">
            {post.text}
          </p>
        )}

        {(post.media_url || post.image_url) && (
          <div className="rounded-xl overflow-hidden border border-surface-border/30">
            <img
              src={post.media_url || post.image_url}
              alt="Content"
              className="w-full object-cover max-h-72 bg-surface-overlay"
              loading="lazy"
            />
          </div>
        )}

        {/* Moderation scores */}
        {post && (
          <div className="flex flex-wrap gap-2 p-3 bg-surface-overlay/30 rounded-xl">
            <ScoreTag label="Toxicity" score={post.toxicity_score} />
            <ScoreTag label="NSFW" score={post.nsfw_score} />
            <ScoreTag label="Misinfo" score={post.misinfo_score} />
          </div>
        )}

        {/* Flag reason */}
        {post.reason && (
          <div className="flex items-center gap-2 p-3 bg-status-flagged/5 border border-status-flagged/20 rounded-xl">
            <HiOutlineExclamation className="w-4 h-4 text-status-flagged shrink-0" />
            <p className="text-xs text-status-flagged">{post.reason}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-surface-border/30">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleApprove}
            isLoading={reviewPost.isPending}
            className="flex-1 !border-status-approved/30 !text-status-approved hover:!bg-status-approved/10"
          >
            <HiOutlineCheck className="w-4 h-4" />
            Approve
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowRejectModal(true)}
            className="flex-1"
          >
            <HiOutlineX className="w-4 h-4" />
            Reject
          </Button>
        </div>
      </motion.div>

      {/* Reject Modal */}
      <Modal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title="Reject Post"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Provide a reason for rejecting this post:
          </p>
          <textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Reason for rejection..."
            rows={3}
            className="input-field resize-none text-sm"
          />
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm" onClick={() => setShowRejectModal(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleReject}
              isLoading={reviewPost.isPending}
              disabled={!rejectReason.trim()}
            >
              Reject Post
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function ScoreTag({ label, score }) {
  if (score == null) return null;

  const getColor = (s) => {
    if (s > 0.7) return 'text-status-rejected bg-status-rejected/10';
    if (s > 0.4) return 'text-status-flagged bg-status-flagged/10';
    return 'text-status-approved bg-status-approved/10';
  };

  return (
    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${getColor(score)}`}>
      {label}: {(score * 100).toFixed(0)}%
    </span>
  );
}
