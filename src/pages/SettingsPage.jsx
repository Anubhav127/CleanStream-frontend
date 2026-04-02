import { motion } from 'framer-motion';
import ChangePasswordForm from '../components/settings/ChangePasswordForm';
import ActiveSessionsList from '../components/settings/ActiveSessionsList';
import EmailVerificationBanner from '../components/settings/EmailVerificationBanner';
import { useAuth } from '../hooks/useAuth';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary mt-1">Manage your account settings</p>
      </div>

      {user && !user.is_verified && <EmailVerificationBanner />}

      <ChangePasswordForm />
      <ActiveSessionsList />
    </motion.div>
  );
}
