import PostCard from '../post/PostCard';
import { SkeletonCard } from '../ui/Loader';
import EmptyState from '../ui/EmptyState';
import { HiOutlineNewspaper } from 'react-icons/hi';

export default function FeedList({ posts, isLoading, showStatus = false }) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <EmptyState
        icon={HiOutlineNewspaper}
        title="No posts yet"
        description="When posts are published and approved, they'll show up here."
      />
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post, index) => (
        <PostCard
          key={post.id}
          post={post}
          index={index}
          showStatus={showStatus}
        />
      ))}
    </div>
  );
}
