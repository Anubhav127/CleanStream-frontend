import { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineLockClosed,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
} from 'react-icons/hi';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { authApi } from '../api/authApi';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-glow-accent opacity-30" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative glass-card p-8 max-w-md w-full text-center space-y-4"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-status-rejected/10 flex items-center justify-center">
            <HiOutlineExclamationCircle className="w-8 h-8 text-status-rejected" />
          </div>
          <h1 className="text-xl font-bold text-text-primary">Invalid Link</h1>
          <p className="text-sm text-text-secondary">
            This password reset link is invalid or missing a token.
          </p>
          <Link
            to="/forgot-password"
            className="text-accent hover:text-accent-light transition-colors font-medium text-sm"
          >
            Request a new reset link
          </Link>
        </motion.div>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (form.newPassword.length < 6) e.newPassword = 'Min 6 characters';
    if (form.newPassword !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setApiError('');
    setIsLoading(true);

    try {
      await authApi.resetPassword({
        resetToken: token,
        newPassword: form.newPassword,
      });
      setSuccess(true);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (apiError) setApiError('');
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-glow-accent opacity-30" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative glass-card p-8 max-w-md w-full text-center space-y-4"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-status-approved/10 flex items-center justify-center">
            <HiOutlineCheckCircle className="w-8 h-8 text-status-approved" />
          </div>
          <h1 className="text-xl font-bold text-text-primary">Password Reset!</h1>
          <p className="text-sm text-text-secondary">
            Your password has been successfully reset. You can now sign in with your new password.
          </p>
          <Button onClick={() => navigate('/login')}>
            Go to Sign In
          </Button>
        </motion.div>
      </div>
    );
  }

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
          <p className="text-text-secondary text-sm">Set a new password</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5 shadow-glow">
          {apiError && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-3 rounded-xl bg-status-rejected/10 border border-status-rejected/20 text-status-rejected text-sm text-center"
            >
              {apiError}
            </motion.div>
          )}

          <Input
            label="New Password"
            type="password"
            icon={HiOutlineLockClosed}
            value={form.newPassword}
            onChange={updateField('newPassword')}
            error={errors.newPassword}
            placeholder="••••••••"
            autoComplete="new-password"
          />

          <Input
            label="Confirm Password"
            type="password"
            icon={HiOutlineLockClosed}
            value={form.confirmPassword}
            onChange={updateField('confirmPassword')}
            error={errors.confirmPassword}
            placeholder="••••••••"
            autoComplete="new-password"
          />

          <Button type="submit" isLoading={isLoading} className="w-full">
            Reset Password
          </Button>
        </form>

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
