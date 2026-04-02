import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineCheckCircle } from 'react-icons/hi';
import { authApi } from '../../api/authApi';
import toast from 'react-hot-toast';
import Button from '../ui/Button';

export default function EmailVerificationBanner() {
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleResend = async () => {
    setIsSending(true);
    try {
      await authApi.resendEmailVerification();
      setSent(true);
      toast.success('Verification email sent! Check your inbox.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send verification email');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 flex items-start gap-3"
    >
      <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-500 shrink-0 mt-0.5">
        <HiOutlineMail className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-text-primary">
          Verify your email
        </h3>
        <p className="text-xs text-text-secondary mt-1">
          Your email address is not verified. Please check your inbox for the verification link, or request a new one.
        </p>
        <div className="mt-3">
          {sent ? (
            <div className="flex items-center gap-2 text-xs text-status-approved">
              <HiOutlineCheckCircle className="w-4 h-4" />
              <span>Verification email sent! Check your inbox.</span>
            </div>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={handleResend}
              isLoading={isSending}
            >
              Resend Verification Email
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
