import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineCheckCircle } from 'react-icons/hi';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { authApi } from '../api/authApi';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      await authApi.forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset email');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-glow-accent opacity-30" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold text-gradient mb-2"
          >
            CleanStream
          </motion.h1>
          <p className="text-text-secondary text-sm">Reset your password</p>
        </div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 shadow-glow text-center space-y-4"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-status-approved/10 flex items-center justify-center">
              <HiOutlineCheckCircle className="w-8 h-8 text-status-approved" />
            </div>
            <h2 className="text-lg font-bold text-text-primary">Check your email</h2>
            <p className="text-sm text-text-secondary">
              We&apos;ve sent a password reset link to <strong className="text-text-primary">{email}</strong>. 
              Check your inbox and follow the instructions.
            </p>
            <p className="text-xs text-text-muted">
              Didn&apos;t receive it? Check your spam folder or{' '}
              <button
                onClick={() => setSent(false)}
                className="text-accent hover:text-accent-light transition-colors font-medium"
              >
                try again
              </button>
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5 shadow-glow">
            <p className="text-sm text-text-secondary">
              Enter your email address and we&apos;ll send you a link to reset your password.
            </p>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-3 rounded-xl bg-status-rejected/10 border border-status-rejected/20 text-status-rejected text-sm text-center"
              >
                {error}
              </motion.div>
            )}

            <Input
              label="Email"
              type="email"
              icon={HiOutlineMail}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="you@example.com"
              autoComplete="email"
            />

            <Button type="submit" isLoading={isLoading} className="w-full">
              Send Reset Link
            </Button>
          </form>
        )}

        <p className="text-center text-sm text-text-secondary mt-6">
          Remember your password?{' '}
          <Link to="/login" className="text-accent hover:text-accent-light transition-colors font-medium">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
