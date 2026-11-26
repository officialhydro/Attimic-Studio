import { useState, type FormEvent } from 'react';
import { ShieldCheck, LogOut } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { adminUpdatePassword } from '../../../lib/adminService';
import { StatusBanner } from '../../../components/admin/AdminShared';

export function AccountModule() {
  const { user, adminRole, signOut } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setBanner({ type: 'error', message: 'Password must be at least 8 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setBanner({ type: 'error', message: 'Passwords do not match.' });
      return;
    }

    setSaving(true);
    try {
      await adminUpdatePassword(newPassword);
      setNewPassword('');
      setConfirmPassword('');
      setBanner({ type: 'success', message: 'Password updated successfully.' });
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to update password.',
      });
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]';

  return (
    <div className="space-y-6 max-w-lg">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Account & Security</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage your administrator session and password.
        </p>
      </div>

      <div className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          <ShieldCheck className="w-4 h-4 text-[#7EB814] dark:text-[#C9F36B]" />
          <span>Authorized Administrator</span>
        </div>
        <p className="text-base font-medium">{user?.email}</p>
        <p className="text-xs text-[var(--text-secondary)]">Role: {adminRole || 'admin'}</p>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      <form
        onSubmit={(e) => void handlePasswordChange(e)}
        className="rounded-2xl p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4"
      >
        <h2 className="font-display text-lg font-bold">Change Password</h2>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className={inputClass}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            className={inputClass}
            required
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="min-h-[44px] px-5 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
        >
          {saving ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      <button
        type="button"
        onClick={() => void signOut()}
        className="min-h-[44px] px-5 rounded-xl inline-flex items-center gap-2 text-sm font-semibold border border-[var(--border-strong)] text-red-500 hover:bg-red-500/10 cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </button>
    </div>
  );
}
