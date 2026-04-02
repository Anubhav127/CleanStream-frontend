import { NavLink } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlinePlusCircle,
  HiOutlineUser,
  HiOutlineCog,
  HiOutlineShieldCheck,
  HiOutlineUsers,
} from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';
import { USER_ROLES } from '../../utils/constants';

const navItems = [
  { to: '/', icon: HiOutlineHome, label: 'Feed' },
  { to: '/create', icon: HiOutlinePlusCircle, label: 'Create' },
  { to: '/settings', icon: HiOutlineCog, label: 'Settings' },
];

export default function MobileNav() {
  const { user } = useAuth();

  const isModerator =
    user?.role === USER_ROLES.MODERATOR || user?.role === USER_ROLES.ADMIN;
  const isAdmin = user?.role === USER_ROLES.ADMIN;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-raised/80 backdrop-blur-xl border-t border-surface-border/50">
      <div className="flex items-center justify-around py-2 px-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors ${isActive
                ? 'text-accent'
                : 'text-text-muted hover:text-text-secondary'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}

        {user && (
          <NavLink
            to={`/profile/${user.id}`}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors ${isActive
                ? 'text-accent'
                : 'text-text-muted hover:text-text-secondary'
              }`
            }
          >
            <HiOutlineUser className="w-5 h-5" />
            <span className="text-[10px] font-medium">Profile</span>
          </NavLink>
        )}

        {isModerator && (
          <NavLink
            to="/moderation"
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors ${isActive
                ? 'text-accent'
                : 'text-text-muted hover:text-text-secondary'
              }`
            }
          >
            <HiOutlineShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-medium">Mod</span>
          </NavLink>
        )}

        {isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors ${isActive
                ? 'text-accent'
                : 'text-text-muted hover:text-text-secondary'
              }`
            }
          >
            <HiOutlineUsers className="w-5 h-5" />
            <span className="text-[10px] font-medium">Admin</span>
          </NavLink>
        )}
      </div>
    </nav>
  );
}

