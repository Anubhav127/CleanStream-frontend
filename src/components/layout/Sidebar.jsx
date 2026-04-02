import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineHome,
  HiOutlinePlusCircle,
  HiOutlineUser,
  HiOutlineCog,
  HiOutlineShieldCheck,
  HiOutlineLogout,
  HiOutlineUsers,
  HiOutlineClipboardList,
} from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { USER_ROLES } from '../../utils/constants';
import Avatar from '../ui/Avatar';

const navItems = [
  { to: '/', icon: HiOutlineHome, label: 'Feed' },
  { to: '/create', icon: HiOutlinePlusCircle, label: 'Create Post' },
  { to: '/settings', icon: HiOutlineCog, label: 'Settings' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isModerator =
    user?.role === USER_ROLES.MODERATOR || user?.role === USER_ROLES.ADMIN;
  const isAdmin = user?.role === USER_ROLES.ADMIN;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 border-r border-surface-border/50 bg-surface-raised/30 backdrop-blur-xl">
      {/* Logo */}
      <div className="p-6 pb-4">
        <motion.h1
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-extrabold text-gradient select-none"
        >
          CleanStream
        </motion.h1>
        <p className="text-xs text-text-muted mt-1">Content that matters</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'nav-link-active' : 'nav-link'
            }
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}

        {/* Profile link */}
        {user && (
          <NavLink
            to={`/profile/${user.id}`}
            className={({ isActive }) =>
              isActive ? 'nav-link-active' : 'nav-link'
            }
          >
            <HiOutlineUser className="w-5 h-5" />
            <span className="font-medium">Profile</span>
          </NavLink>
        )}

        {/* Moderation — only for moderators/admins */}
        {isModerator && (
          <>
            <div className="pt-4 pb-2 px-4">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest">
                Moderation
              </p>
            </div>
            <NavLink
              to="/moderation"
              className={({ isActive }) =>
                isActive ? 'nav-link-active' : 'nav-link'
              }
            >
              <HiOutlineShieldCheck className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </NavLink>
          </>
        )}

        {/* Admin — only for admins */}
        {isAdmin && (
          <>
            <div className="pt-4 pb-2 px-4">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest">
                Admin
              </p>
            </div>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                isActive ? 'nav-link-active' : 'nav-link'
              }
            >
              <HiOutlineUsers className="w-5 h-5" />
              <span className="font-medium">User Management</span>
            </NavLink>
          </>
        )}
      </nav>

      {/* User card */}
      {user && (
        <div className="p-3 border-t border-surface-border/50">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-overlay/30">
            <Avatar username={user.username || user.email} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {user.username || user.email}
              </p>
              <p className="text-xs text-text-muted capitalize">{user.role?.toLowerCase()}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-text-muted hover:text-status-rejected hover:bg-status-rejected/10 transition-colors"
              title="Logout"
            >
              <HiOutlineLogout className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
