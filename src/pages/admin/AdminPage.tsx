import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldAlert, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AttimicLogo } from '../../components/AttimicLogo';
import { PageMeta } from '../../components/PageMeta';
import { AdminLayout, type AdminTabId } from '../../components/admin/AdminLayout';
import { DashboardModule } from './modules/DashboardModule';
import { ProjectsModule } from './modules/ProjectsModule';
import { MediaModule } from './modules/MediaModule';
import { AccountModule } from './modules/AccountModule';

export function AdminPage() {
  const { user, isAdmin, loading, signIn, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTabId>('dashboard');
  const [projectIntent, setProjectIntent] = useState<{ mode: 'new' | 'edit'; projectId?: string } | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showSetupHelp, setShowSetupHelp] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setAuthError('');
    const { error } = await signIn(email, password);
    if (error) {
      setAuthError(error);
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] text-[var(--text-secondary)] text-sm">
        Checking administrator session...
      </div>
    );
  }

  // Not signed in -> Secure Login Screen
  if (!user) {
    return (
      <>
        <PageMeta
          title="Admin Login — ATTIMIC Creative Studio"
          description="Secure administrator sign-in for ATTIMIC Creative Studio."
        />
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[var(--bg-page)] text-[var(--text-primary)]">
          <div className="w-full max-w-md space-y-6">
            <div className="flex items-center justify-between">
              <AttimicLogo size="md" />
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Site</span>
              </Link>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--card-shadow)] space-y-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  <Lock className="w-3.5 h-3.5 text-[#7EB814] dark:text-[#C9F36B]" />
                  <span>Studio Admin</span>
                </div>
                <h1 className="font-display text-2xl font-bold">Sign in to manage ATTIMIC</h1>
              </div>

              <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="admin-email" className="block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@attimic.studio"
                    autoComplete="email"
                    required
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-[var(--text-primary)]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="admin-password" className="block text-sm font-medium">
                    Password
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm focus:outline-none focus:border-[var(--text-primary)]"
                  />
                </div>

                {authError && (
                  <p role="alert" className="text-xs text-red-500">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setShowSetupHelp((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
                >
                  <span>First-time administrator setup</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showSetupHelp ? 'rotate-180' : ''}`}
                  />
                </button>
                {showSetupHelp && (
                  <ol className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)] list-decimal pl-4 leading-relaxed">
                    <li>Open Supabase Dashboard -&gt; Authentication -&gt; Users -&gt; Add user.</li>
                    <li>Copy the new user&apos;s UUID.</li>
                    <li>
                      In SQL Editor, run:{' '}
                      <code className="text-[11px]">
                        insert into public.admin_users (user_id, email, role) values
                        (&apos;UUID&apos;, &apos;email&apos;, &apos;super_admin&apos;);
                      </code>
                    </li>
                  </ol>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Signed in, but NOT in public.admin_users -> Blocked
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg-page)] text-[var(--text-primary)]">
        <div className="w-full max-w-md rounded-3xl p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold">Access Denied</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Signed in as <strong>{user.email}</strong>, which is not listed in{' '}
            <code>public.admin_users</code>.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="min-h-[44px] px-4 inline-flex items-center rounded-xl text-sm font-medium border border-[var(--border-strong)]"
            >
              Return Home
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="min-h-[44px] px-4 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Admin Panel — ATTIMIC Creative Studio"
        description="ATTIMIC Creative Studio content management panel."
      />
      <AdminLayout
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setProjectIntent(null);
          setActiveTab(tab);
        }}
      >
        {activeTab === 'dashboard' && (
          <DashboardModule
            onNavigate={(tab) => {
              setProjectIntent(null);
              setActiveTab(tab);
            }}
            onCreateProject={() => {
              setProjectIntent({ mode: 'new' });
              setActiveTab('projects');
            }}
            onEditProject={(projectId) => {
              setProjectIntent({ mode: 'edit', projectId });
              setActiveTab('projects');
            }}
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsModule
            intent={projectIntent}
            onClearIntent={() => setProjectIntent(null)}
          />
        )}
        {activeTab === 'media' && <MediaModule />}
        {activeTab === 'account' && <AccountModule />}
      </AdminLayout>
    </>
  );
}
