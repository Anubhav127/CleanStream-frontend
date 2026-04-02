import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle, HiOutlineExclamationCircle } from 'react-icons/hi';
import { authApi } from '../api/authApi';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/ui/Loader';
import Button from '../components/ui/Button';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const token = searchParams.get('token');

  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setErrorMessage('No verification token found in the URL.');
      return;
    }

    const verify = async () => {
      try {
        await authApi.verifyEmail(token);
        setStatus('success');
        // Refresh the user so is_verified updates across the app
        await refreshUser();
      } catch (err) {
        setStatus('error');
        setErrorMessage(
          err.response?.data?.message || 'Verification failed. The link may have expired.'
        );
      }
    };

    verify();
  }, [token, refreshUser]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <Loader text="Verifying your email..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 max-w-md w-full text-center space-y-4"
      >
        {status === 'success' ? (
          <>
            <div className="mx-auto w-16 h-16 rounded-full bg-status-approved/10 flex items-center justify-center">
              <HiOutlineCheckCircle className="w-8 h-8 text-status-approved" />
            </div>
            <h1 className="text-xl font-bold text-text-primary">
              Email Verified!
            </h1>
            <p className="text-sm text-text-secondary">
              Your email has been successfully verified. You now have full access to CleanStream.
            </p>
            <Button onClick={() => navigate('/')}>
              Go to Feed
            </Button>
          </>
        ) : (
          <>
            <div className="mx-auto w-16 h-16 rounded-full bg-status-rejected/10 flex items-center justify-center">
              <HiOutlineExclamationCircle className="w-8 h-8 text-status-rejected" />
            </div>
            <h1 className="text-xl font-bold text-text-primary">
              Verification Failed
            </h1>
            <p className="text-sm text-text-secondary">
              {errorMessage}
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="ghost" onClick={() => navigate('/settings')}>
                Go to Settings
              </Button>
              <Button onClick={() => navigate('/')}>
                Go to Feed
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
