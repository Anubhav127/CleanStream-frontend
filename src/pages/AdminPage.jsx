import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineUsers,
  HiOutlineTrash,
  HiOutlineShieldCheck,
  HiOutlineSearch,
} from 'react-icons/hi';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Loader from '../components/ui/Loader';
import EmptyState from '../components/ui/EmptyState';
import { useAllUsers, useUpdateUserRole, useDeleteUser } from '../hooks/useAdmin';
import { useAuth } from '../hooks/useAuth';

const ROLES = ['USER', 'MODERATOR', 'ADMIN'];

function timeAgo(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function AdminPage() {
  const { user: currentUser } = useAuth();
  const { data: users, isLoading } = useAllUsers();
  const updateRole = useUpdateUserRole();
  const deleteUser = useDeleteUser();

  const [search, setSearch] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);

  const filteredUsers = (users || []).filter(
    (u) =>
      u.username?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDeleteConfirm = () => {
    if (!deleteModal) return;
    deleteUser.mutate(deleteModal.id, {
      onSuccess: () => setDeleteModal(null),
    });
  };

  if (isLoading) return <Loader text="Loading users..." />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Admin Panel</h1>
        <p className="text-sm text-text-secondary mt-1">Manage users and roles</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-text-primary">{users?.length || 0}</p>
          <p className="text-xs text-text-muted mt-1">Total Users</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-accent">
            {users?.filter((u) => u.role === 'MODERATOR').length || 0}
          </p>
          <p className="text-xs text-text-muted mt-1">Moderators</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-cyan">
            {users?.filter((u) => u.role === 'ADMIN').length || 0}
          </p>
          <p className="text-xs text-text-muted mt-1">Admins</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="input-field pl-10 text-sm"
        />
      </div>

      {/* User list */}
      {filteredUsers.length === 0 ? (
        <EmptyState
          icon={HiOutlineUsers}
          title="No users found"
          description="No users match your search criteria."
        />
      ) : (
        <div className="space-y-2">
          {filteredUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="glass-card p-4 flex items-center gap-4"
            >
              <Avatar username={user.username || user.email} size="md" />

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">
                  {user.username || 'No username'}
                </p>
                <p className="text-xs text-text-muted truncate">{user.email}</p>
                <p className="text-xs text-text-muted mt-0.5">
                  Joined {timeAgo(user.created_at)}
                </p>
              </div>

              {/* Role selector */}
              <select
                value={user.role}
                onChange={(e) =>
                  updateRole.mutate({ userId: user.id, role: e.target.value })
                }
                disabled={user.id === currentUser?.id}
                className="input-field !w-auto !py-1.5 !px-3 text-xs font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>

              {/* Delete */}
              <button
                onClick={() => setDeleteModal(user)}
                disabled={user.id === currentUser?.id}
                className="p-2 rounded-lg text-text-muted hover:text-status-rejected hover:bg-status-rejected/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
                title="Delete user"
              >
                <HiOutlineTrash className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Delete User"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Are you sure you want to delete <strong className="text-text-primary">{deleteModal?.username || deleteModal?.email}</strong>? This action cannot be undone.
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm" onClick={() => setDeleteModal(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleDeleteConfirm}
              isLoading={deleteUser.isPending}
            >
              Delete User
            </Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}
