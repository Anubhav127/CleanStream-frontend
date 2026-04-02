import { useState } from 'react';
import { HiOutlineLockClosed } from 'react-icons/hi';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { authApi } from '../../api/authApi';
import toast from 'react-hot-toast';

export default function ChangePasswordForm() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (form.oldPassword.length < 6) newErrors.oldPassword = 'Must be at least 6 characters';
    if (form.newPassword.length < 6) newErrors.newPassword = 'Must be at least 6 characters';
    if (form.newPassword !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      await authApi.changePassword({
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });
      toast.success('Password changed successfully');
      setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 space-y-5">
      <h3 className="text-lg font-semibold text-text-primary">Change Password</h3>

      <Input
        label="Current Password"
        type="password"
        icon={HiOutlineLockClosed}
        value={form.oldPassword}
        onChange={updateField('oldPassword')}
        error={errors.oldPassword}
        placeholder="Enter current password"
      />

      <Input
        label="New Password"
        type="password"
        icon={HiOutlineLockClosed}
        value={form.newPassword}
        onChange={updateField('newPassword')}
        error={errors.newPassword}
        placeholder="Enter new password"
      />

      <Input
        label="Confirm New Password"
        type="password"
        icon={HiOutlineLockClosed}
        value={form.confirmPassword}
        onChange={updateField('confirmPassword')}
        error={errors.confirmPassword}
        placeholder="Confirm new password"
      />

      <Button type="submit" isLoading={isLoading} className="w-full">
        Update Password
      </Button>
    </form>
  );
}
