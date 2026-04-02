import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CreatePostForm from '../components/post/CreatePostForm';

export default function CreatePostPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Create Post</h1>
        <p className="text-sm text-text-secondary mt-1">
          Share something with the community. Posts are reviewed before publishing.
        </p>
      </div>

      <CreatePostForm onSuccess={() => navigate('/')} />

      {/* Info card */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-2">How it works</h3>
        <ul className="space-y-2 text-xs text-text-secondary">
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-accent/10 text-accent text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
            Write your post — add text, an image, or both
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-accent/10 text-accent text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
            Your post is automatically reviewed by our AI moderation system
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-accent/10 text-accent text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
            Approved posts appear in the public feed
          </li>
        </ul>
      </div>
    </motion.div>
  );
}
