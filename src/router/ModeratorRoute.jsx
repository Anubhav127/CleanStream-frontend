import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { USER_ROLES } from '../utils/constants';
import { PageLoader } from '../components/ui/Loader';

export default function ModeratorRoute({ children }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const isModerator =
    user?.role === USER_ROLES.MODERATOR || user?.role === USER_ROLES.ADMIN;

  if (!isModerator) return <Navigate to="/" replace />;

  return children;
}
