import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePhotograph, HiOutlineX } from 'react-icons/hi';
import Button from '../ui/Button';
import { useCreatePost } from '../../hooks/usePosts';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../ui/Avatar';

export default function CreatePostForm({ onSuccess }) {
  const { user } = useAuth();
  const createPost = useCreatePost();
  const fileInputRef = useRef(null);

  const [text, setText] = useState('');
  const [media, setMedia] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleMediaSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMedia(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeMedia = () => {
    setMedia(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() && !media) return;

    createPost.mutate(
      { text: text.trim() || undefined, media: media || undefined },
      {
        onSuccess: () => {
          setText('');
          removeMedia();
          onSuccess?.();
        },
      }
    );
  };

  const isValid = text.trim().length > 0 || media;

  return (
    <form onSubmit={handleSubmit} className="glass-card p-5 space-y-4">
      <div className="flex gap-3">
        <Avatar username={user?.username || user?.email} size="md" />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
          className="flex-1 bg-transparent text-text-primary placeholder-text-muted resize-none outline-none text-sm leading-relaxed"
        />
      </div>

      {/* Media Preview */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative rounded-xl overflow-hidden border border-surface-border/30"
          >
            <img
              src={preview}
              alt="Upload preview"
              className="w-full max-h-64 object-cover"
            />
            <button
              type="button"
              onClick={removeMedia}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
            >
              <HiOutlineX className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/30">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-text-secondary hover:text-cyan hover:bg-cyan-glow transition-all text-sm"
        >
          <HiOutlinePhotograph className="w-5 h-5" />
          <span>Media</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleMediaSelect}
          className="hidden"
        />

        <Button
          type="submit"
          size="sm"
          isLoading={createPost.isPending}
          disabled={!isValid}
        >
          Publish
        </Button>
      </div>
    </form>
  );
}
