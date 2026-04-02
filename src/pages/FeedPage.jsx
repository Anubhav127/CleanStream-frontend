import { useState } from 'react';
import { motion } from 'framer-motion';
import FeedList from '../components/feed/FeedList';
import { useFeed } from '../hooks/useFeed';
import Button from '../components/ui/Button';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';

export default function FeedPage() {
  const [page, setPage] = useState(1);
  const { data: posts, isLoading } = useFeed(page);

  const feedPosts = Array.isArray(posts) ? posts : posts?.posts || [];
  const hasMore = Array.isArray(posts) ? posts.length >= 10 : posts?.hasMore;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Feed</h1>
        <p className="text-sm text-text-secondary mt-1">See what the community is sharing</p>
      </div>

      {/* Feed */}
      <FeedList posts={feedPosts} isLoading={isLoading} />

      {/* Pagination */}
      {!isLoading && feedPosts.length > 0 && (
        <div className="flex items-center justify-between pt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            <HiOutlineChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          <span className="text-sm text-text-muted">Page {page}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={!hasMore}
          >
            Next
            <HiOutlineChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </motion.div>
  );
}
